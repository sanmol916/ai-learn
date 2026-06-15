/* ===========================================================
   AI Video Studio Course — Presentation Logic
   =========================================================== */
(function () {
  "use strict";

  const slides = Array.from(document.querySelectorAll(".slide"));
  const total = slides.length;
  let current = 0;

  // Elements
  const deck = document.getElementById("deck");
  const progressFill = document.getElementById("progressFill");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const slideName = document.getElementById("slideName");
  const currentEl = document.getElementById("current");
  const totalEl = document.getElementById("total");
  const overview = document.getElementById("overview");
  const overviewGrid = document.getElementById("overviewGrid");
  const overviewBtn = document.getElementById("overviewBtn");
  const closeOverview = document.getElementById("closeOverview");
  const fullscreenBtn = document.getElementById("fullscreenBtn");

  totalEl.textContent = total;

  /* ---------- Core navigation ---------- */
  function goTo(index, opts) {
    opts = opts || {};
    index = Math.max(0, Math.min(total - 1, index));
    if (index === current && !opts.force) return;

    slides.forEach((s, i) => {
      s.classList.remove("is-active", "is-prev");
      if (i === index) {
        s.classList.add("is-active");
        // re-trigger inner animation
        const inner = s.querySelector(".slide-inner");
        if (inner) {
          inner.style.animation = "none";
          // force reflow
          void inner.offsetWidth;
          inner.style.animation = "";
        }
      } else if (i < index) {
        s.classList.add("is-prev");
      }
    });

    current = index;
    update();
    updateHash();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function update() {
    const pct = total > 1 ? (current / (total - 1)) * 100 : 100;
    progressFill.style.width = pct + "%";
    currentEl.textContent = current + 1;
    const name = slides[current].getAttribute("data-title") || "Slide " + (current + 1);
    slideName.textContent = name;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    // sync overview highlight
    Array.from(overviewGrid.children).forEach((c, i) => {
      c.classList.toggle("active", i === current);
    });
  }

  function updateHash() {
    history.replaceState(null, "", "#" + (current + 1));
  }

  /* ---------- Build overview ---------- */
  slides.forEach((s, i) => {
    const card = document.createElement("div");
    card.className = "ov-card";
    const title = s.getAttribute("data-title") || "Slide " + (i + 1);
    card.innerHTML =
      '<span class="ov-num">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<span class="ov-title">' + title + "</span>";
    card.addEventListener("click", function () {
      goTo(i);
      toggleOverview(false);
    });
    overviewGrid.appendChild(card);
  });

  function toggleOverview(forceState) {
    const open = typeof forceState === "boolean" ? forceState : !overview.classList.contains("open");
    overview.classList.toggle("open", open);
  }

  /* ---------- Fullscreen ---------- */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      (document.documentElement.requestFullscreen || function () {}).call(document.documentElement);
    } else {
      (document.exitFullscreen || function () {}).call(document);
    }
  }

  /* ---------- Buttons ---------- */
  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);
  overviewBtn.addEventListener("click", function () { toggleOverview(); });
  closeOverview.addEventListener("click", function () { toggleOverview(false); });
  fullscreenBtn.addEventListener("click", toggleFullscreen);

  /* ---------- Keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    if (overview.classList.contains("open")) {
      if (e.key === "Escape" || e.key.toLowerCase() === "o") { toggleOverview(false); }
      return;
    }
    switch (e.key) {
      case "ArrowRight":
      case "PageDown":
      case " ":
        e.preventDefault(); next(); break;
      case "ArrowLeft":
      case "PageUp":
        e.preventDefault(); prev(); break;
      case "Home":
        e.preventDefault(); goTo(0); break;
      case "End":
        e.preventDefault(); goTo(total - 1); break;
      case "f":
      case "F":
        toggleFullscreen(); break;
      case "o":
      case "O":
        toggleOverview(); break;
      default:
        // number keys jump to slide
        if (/^[0-9]$/.test(e.key)) {
          // handled via simple buffer below
        }
    }
  });

  /* ---------- Touch / swipe ---------- */
  let touchX = null, touchY = null;
  deck.addEventListener("touchstart", function (e) {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  deck.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next(); else prev();
    }
    touchX = touchY = null;
  }, { passive: true });

  /* ---------- Mouse wheel (debounced) ---------- */
  let wheelLock = false;
  deck.addEventListener("wheel", function (e) {
    if (overview.classList.contains("open")) return;
    if (Math.abs(e.deltaY) < 25) return;
    if (wheelLock) return;
    wheelLock = true;
    if (e.deltaY > 0) next(); else prev();
    setTimeout(function () { wheelLock = false; }, 650);
  }, { passive: true });

  /* ---------- Init from hash ---------- */
  function initFromHash() {
    const n = parseInt((location.hash || "").replace("#", ""), 10);
    if (!isNaN(n) && n >= 1 && n <= total) {
      goTo(n - 1, { force: true });
    } else {
      goTo(0, { force: true });
    }
  }

  initFromHash();
})();
