/* Sole Surgeon Sales Module POC - journey auto-play.
   Glides a simulated cursor to the REAL controls and presses them, so the demo exercises the same code as a user. */
(function () {
  var cursor = document.getElementById("demoCursor");
  var playing = false;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 80) : ms); }); };
  var $ = function (s) { return document.querySelector(s); };

  function center(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  function reveal(el) {
    var sc = document.getElementById("scroll");
    if (!sc.contains(el)) return sleep(100);
    var top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
    sc.scrollTo({ top: top - sc.clientHeight / 2 + el.offsetHeight / 2 });
    return sleep(550);
  }

  async function moveTo(el) {
    await reveal(el);
    var c = center(el);
    cursor.style.left = c.x - 11 + "px"; cursor.style.top = c.y - 11 + "px";
    await sleep(800);
  }
  async function press(sel) {
    var el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    await moveTo(el);
    cursor.classList.remove("pulse"); void cursor.offsetWidth; cursor.classList.add("pulse");
    await sleep(180);
    el.click();
    await sleep(450);
  }
  async function type(sel, text) {
    var el = $(sel);
    await moveTo(el);
    el.focus();
    for (var i = 1; i <= text.length; i++) {
      el.value = text.slice(0, i);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      await sleep(45);
    }
    el.blur();
    await sleep(250);
  }

  async function play() {
    if (playing) return;
    playing = true;
    var btn = $("#playDemo"); btn.textContent = "Playing...";
    try {
      window.POCApp.reset();
      await sleep(1100);                                   // catalog skeleton -> list
      await type("#q", "clean");                           // search
      await press('[data-act="add"][data-id="SVC-001"]');  // add Essential Cleaning
      await press('[data-act="add"][data-id="SVC-002"]');  // add Surgical Deep Clean
      await press('[data-act="inc"][data-id="SVC-001"]');  // second pair
      await press("#clearQ");
      await press('[data-act="add"][data-id="PRD-102"]');  // a product in the same order
      await press("#cbGo");                                // jump to customer info
      await type("#fName", "Paolo Reyes");
      await type("#fPhone", "0917 555 0142");
      await type("#fEmail", "paolo@example.com");
      await type("#fNotes", "Two pairs of white runners. Pickup on Saturday.");
      await sleep(400);
      await press("#submitBtn");                           // submit -> confirmation
      await sleep(2200);
      await press("#again");
    } finally {
      cursor.style.left = "-50px"; cursor.style.top = "-50px";
      btn.textContent = "Play journey"; playing = false;
    }
  }

  document.getElementById("playDemo").addEventListener("click", play);
})();
