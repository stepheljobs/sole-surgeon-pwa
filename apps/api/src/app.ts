import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { HTTPException } from 'hono/http-exception';
import type { MiddlewareHandler } from 'hono';
import { assertEnv, EnvError, type Env } from './env';
import { ApiError, errorBody, newRequestId } from './errors';
import { MappingError } from './airtable/field-mapping';
import { MappingCheckSkipped, verifyMapping } from './airtable/verify-mapping';
import type { FetchFn } from './airtable/http';
import { healthRoutes } from './routes/health';

export interface AppEnv {
  Bindings: Env;
  Variables: { requestId: string; fetch: FetchFn };
}

export interface AppOptions {
  /** Injected in tests; defaults to the global fetch. */
  fetch?: FetchFn;
}

const requestIdMiddleware: MiddlewareHandler<AppEnv> = async (c, next) => {
  const requestId = newRequestId();
  c.set('requestId', requestId);
  c.header('X-Request-Id', requestId);
  await next();
};

/** Fails the request with a clear message when a required binding is missing. */
const envGuard: MiddlewareHandler<AppEnv> = async (c, next) => {
  assertEnv(c.env);
  await next();
};

/** Rejects malformed JSON bodies with the documented 400, never a stack trace. */
const jsonBodyGuard: MiddlewareHandler<AppEnv> = async (c, next) => {
  const method = c.req.method;
  const type = c.req.header('content-type') ?? '';
  if ((method === 'POST' || method === 'PUT' || method === 'PATCH') && type.includes('application/json')) {
    const text = await c.req.raw.clone().text();
    try {
      JSON.parse(text);
    } catch {
      throw new ApiError(400, 'VALIDATION_FAILED', 'Request body is not valid JSON');
    }
  }
  await next();
};

/**
 * Verifies the Airtable field mapping once per Worker instance. A wrong or missing field
 * fails every request (except /health) with a message naming the field. A check that cannot
 * run (Airtable unreachable) is retried on the next request and never blocks traffic.
 */
function mappingGuard(): MiddlewareHandler<AppEnv> {
  let pending: Promise<void> | null = null;
  let failure: MappingError | null = null;

  return async (c, next) => {
    if (c.env.AIRTABLE_MAPPING_CHECK === 'true' && c.req.path !== '/api/v1/health') {
      if (failure) throw failure;
      pending ??= verifyMapping(c.env, c.var.fetch);
      try {
        await pending;
      } catch (err) {
        if (err instanceof MappingError) {
          failure = err;
          throw err;
        }
        pending = null;
        if (!(err instanceof MappingCheckSkipped)) throw err;
        console.warn(`[mapping-check] skipped: ${err.message}`);
      }
    }
    await next();
  };
}

export function createApp(options: AppOptions = {}) {
  const app = new Hono<AppEnv>();
  const fetchFn: FetchFn = options.fetch ?? ((input, init) => fetch(input, init));

  app.use('*', requestIdMiddleware);
  app.use('*', async (c, next) => {
    c.set('fetch', fetchFn);
    await next();
  });
  app.use(
    '/api/v1/*',
    cors({
      origin: (origin, c) => (origin && origin === c.env.ALLOWED_ORIGIN ? origin : null),
      allowMethods: ['GET', 'POST', 'OPTIONS'],
      allowHeaders: ['Content-Type'],
      exposeHeaders: ['X-Request-Id', 'Retry-After'],
      maxAge: 600,
    }),
  );
  app.use('/api/v1/*', envGuard);
  app.use('/api/v1/*', jsonBodyGuard);
  app.use('/api/v1/*', mappingGuard());

  app.route('/api/v1', healthRoutes);

  app.notFound((c) => {
    const requestId = c.get('requestId') ?? newRequestId();
    return c.json(errorBody('NOT_FOUND', 'Route not found', requestId), 404);
  });

  app.onError((err, c) => {
    const requestId = c.get('requestId') ?? newRequestId();

    if (err instanceof ApiError) {
      return c.json(errorBody(err.code, err.message, requestId, err.fields), err.status as 400);
    }
    if (err instanceof EnvError) {
      console.error(`[${requestId}] ${err.message}`);
      return c.json(errorBody('INTERNAL_ERROR', err.message, requestId), 500);
    }
    if (err instanceof MappingError) {
      console.error(`[${requestId}] ${err.message}`);
      return c.json(errorBody('INTERNAL_ERROR', err.message, requestId), 500);
    }
    if (err instanceof HTTPException) {
      if (err.status === 400) return c.json(errorBody('VALIDATION_FAILED', 'Request is not valid', requestId), 400);
      if (err.status === 404) return c.json(errorBody('NOT_FOUND', 'Route not found', requestId), 404);
      if (err.status === 429) return c.json(errorBody('RATE_LIMITED', 'Too many requests', requestId), 429);
    }
    if (err instanceof SyntaxError) {
      return c.json(errorBody('VALIDATION_FAILED', 'Request body is not valid JSON', requestId), 400);
    }

    // Unexpected: log the detail server-side, return nothing internal to the caller.
    console.error(`[${requestId}] unhandled error`, err);
    return c.json(errorBody('INTERNAL_ERROR', 'Something went wrong. Please try again.', requestId), 500);
  });

  return app;
}

export type App = ReturnType<typeof createApp>;
