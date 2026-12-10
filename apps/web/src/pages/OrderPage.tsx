import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { useLanguage } from '../hooks/useLanguage';
import { fetchHealth } from '../lib/api';
import { useOrderStore } from '../store/orderStore';

const searchSchema = z.object({ q: z.string().max(100) });
type SearchValues = z.infer<typeof searchSchema>;

const formatPeso = (amount: number) =>
  new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(amount);

function GlobeIcon() {
  return (
    <svg className="h-[18px] w-[18px] fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
    </svg>
  );
}

function AppHeader() {
  const { t } = useTranslation();
  const { language, languages, setLanguage } = useLanguage();
  return (
    <header
      className="bg-header px-4 pb-11 pt-4 text-white"
      style={{ borderBottomLeftRadius: '50% 28px', borderBottomRightRadius: '50% 28px' }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-base font-bold">
          <span
            role="img"
            aria-label={t('app.logoAlt')}
            className="h-10 w-10 rounded-full border-2 border-white/60 bg-white bg-no-repeat"
            style={{ backgroundImage: 'url(/brand/logo.png)', backgroundSize: '300%', backgroundPosition: '50% 32%' }}
          />
          <span>{t('app.name')}</span>
        </div>
        <label className="flex min-h-9 items-center gap-1.5 rounded-full bg-white/15 px-3">
          <GlobeIcon />
          <span className="sr-only-label">{t('header.language')}</span>
          <select
            value={language}
            onChange={(e) => void setLanguage(e.target.value as typeof language)}
            className="min-h-9 appearance-none border-0 bg-transparent text-sm font-semibold text-white outline-none"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code} className="text-text">
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4">
        <h1 className="m-0 text-[32px] font-bold leading-[1.1]">{t('header.greeting')}</h1>
        <p className="mb-0 mt-2 text-sm opacity-95">{t('header.subtitle')}</p>
      </div>
    </header>
  );
}

function BrandBanner() {
  const { t } = useTranslation();
  return (
    <div
      className="relative -mt-6 mx-4 flex min-h-16 items-center justify-center gap-3 rounded-card bg-ink text-lg font-bold tracking-[0.22em] text-white"
      aria-label={t('app.banner')}
    >
      <svg className="h-7 w-7 fill-none stroke-current" strokeWidth="1.6" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 16c0-3 1-5 3-6l3-1 2 2 4 1c3 1 6 2 6 5v1H3z" />
        <path d="M17 3v6M14 6h6" />
      </svg>
      <span>{t('app.banner')}</span>
    </div>
  );
}

function CatalogSearch() {
  const { t } = useTranslation();
  const setQuery = useOrderStore((s) => s.setQuery);
  const { register } = useForm<SearchValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { q: '' },
    mode: 'onChange',
  });
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="p-4">
      <div className="flex min-h-touch items-center gap-2 rounded-full border border-line bg-surface px-4 text-muted focus-within:border-header focus-within:ring-[3px] focus-within:ring-header/20">
        <svg className="h-5 w-5 shrink-0 fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <label htmlFor="catalog-search" className="sr-only-label">
          {t('search.label')}
        </label>
        <input
          id="catalog-search"
          type="search"
          autoComplete="off"
          placeholder={t('search.placeholder')}
          className="min-h-11 min-w-0 flex-1 border-0 bg-transparent text-text outline-none placeholder:text-muted"
          {...register('q', { onChange: (e) => setQuery(e.target.value) })}
        />
      </div>
    </form>
  );
}

function ProductList() {
  const { t } = useTranslation();
  const name = t('catalog.placeholderName');
  return (
    <section className="px-4 pb-4">
      <div className="rounded-card border border-line bg-surface shadow-[0_1px_2px_rgba(17,24,39,0.06)]">
        <div className="px-4 pb-2 pt-4">
          <h2 className="m-0 text-lg font-bold">{t('catalog.title')}</h2>
          <p className="mb-0 mt-0.5 text-[13px] text-muted-strong">{t('catalog.subtitle')}</p>
        </div>
        <ul className="m-0 list-none px-4 pb-2">
          <li className="grid grid-cols-[72px_1fr_auto] items-center gap-3 py-3">
            <div className="h-[72px] w-[72px] rounded-xl bg-shell" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-[15px] font-semibold leading-tight">{name}</div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="text-[15px] font-bold text-price-text">{formatPeso(499)}</span>
                <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted-strong">
                  {t('catalog.placeholderBadge')}
                </span>
              </div>
            </div>
            <button
              type="button"
              aria-label={t('catalog.add', { name })}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-line bg-surface text-text hover:border-header hover:text-header-dark"
            >
              <svg className="h-5 w-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}

/** Calls GET /api/v1/health through VITE_API_BASE_URL so deployments can confirm the PWA reaches the Worker. */
function ServiceStatus() {
  const { t } = useTranslation();
  const { data, isError, isPending } = useQuery({ queryKey: ['health'], queryFn: ({ signal }) => fetchHealth(signal) });
  const label = isPending ? t('status.checking') : isError ? t('status.down') : t('status.ok');
  return (
    <p className="px-4 pb-6 text-center text-xs text-muted-strong" aria-label={t('status.label')} data-airtable={data?.airtable}>
      {label}
    </p>
  );
}

export function OrderPage() {
  return (
    <div className="mx-auto min-h-screen max-w-[480px] bg-surface">
      <AppHeader />
      <BrandBanner />
      <main>
        <CatalogSearch />
        <ProductList />
      </main>
      <ServiceStatus />
    </div>
  );
}
