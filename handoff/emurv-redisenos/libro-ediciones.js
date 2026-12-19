const cover = document.querySelector("[data-cover]");
const demoPanel = document.querySelector("[data-book-demo]");
const demoViewport = document.querySelector("[data-demo-viewport]");
const demoFrame = document.querySelector("[data-demo-frame]");
const demoPreview = document.querySelector("[data-demo-preview]");
const demoLoading = document.querySelector("[data-demo-loading]");
const demoMaximize = document.querySelector("[data-demo-maximize]");
const demoLaunch = document.querySelector("[data-demo-launch]");
const demoSpreadId = demoPanel.closest("[data-book-spread]").id;
const reader = document.querySelector("[data-reader]");
const book = document.querySelector("[data-book]");
const viewport = document.querySelector("[data-book-viewport]");
const footer = document.querySelector(".reader-footer");
const fitDesktop = window.matchMedia(
  "(min-width: 1100px) and (min-height: 740px)",
);
const spreads = [...document.querySelectorAll("[data-book-spread]")];
const links = [...document.querySelectorAll("[data-chapter-link]")];
const previous = document.querySelector("[data-prev]");
const next = document.querySelector("[data-next]");
const status = document.querySelector("[data-page-status]");
const turningPage = document.querySelector("[data-turn-page]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktop = window.matchMedia("(min-width: 811px)");
const labels = spreads.map((spread) => [
  spread.dataset.title,
  spread.dataset.folios,
]);
const chapterSelect = document.querySelector(".chapter-select");
let current = -1;
let turnTimeout;
let turnUnderlay;

function clearTurn() {
  window.clearTimeout(turnTimeout);
  turningPage.hidden = true;
  turningPage.className = "page-turn";
  turningPage.replaceChildren();
  turnUnderlay?.remove();
  turnUnderlay = null;
}

function clonePage(spread, side) {
  const page = spread.querySelector(side).cloneNode(true);
  page
    .querySelectorAll("[id]")
    .forEach((element) => element.removeAttribute("id"));
  // A printed preview is used during the turn; never clone a live emulator.
  const frame = page.querySelector("[data-demo-frame]");
  if (frame) {
    frame.remove();
    page.querySelector("[data-demo-preview]").hidden = false;
    page.querySelector("[data-demo-loading]").hidden = true;
  }
  page.inert = true;
  return page;
}

function animatePage(oldSpread, newSpread, forward) {
  clearTurn();
  if (!desktop.matches || reducedMotion.matches || !oldSpread) return;
  const movingSide = forward ? ".recto" : ".verso";
  const landingSide = forward ? ".verso" : ".recto";

  // The facing page stays in place until the turning leaf lands on it.
  turnUnderlay = document.createElement("div");
  turnUnderlay.className = `turn-underlay ${forward ? "underlay-left" : "underlay-right"}`;
  turnUnderlay.setAttribute("aria-hidden", "true");
  turnUnderlay.inert = true;
  turnUnderlay.append(clonePage(oldSpread, landingSide));
  turningPage.before(turnUnderlay);

  const front = document.createElement("div");
  front.className = "turn-face turn-front";
  front.append(clonePage(oldSpread, movingSide));
  const back = document.createElement("div");
  back.className = "turn-face turn-back";
  back.append(clonePage(newSpread, landingSide));
  turningPage.append(front, back);
  turningPage.hidden = false;
  turningPage.classList.add(
    "leaf-turn",
    forward ? "turn-forward" : "turn-backward",
  );
  turnTimeout = window.setTimeout(clearTurn, 820);
}

function animateCover() {
  clearTurn();
  if (!desktop.matches || reducedMotion.matches) return;
  const print = cover.querySelector(".cover-print").cloneNode(true);
  print.inert = true;
  turningPage.append(print);
  turningPage.hidden = false;
  turningPage.classList.add("turn-cover", "turn-forward");
  turnTimeout = window.setTimeout(clearTurn, 660);
}

function fitBook() {
  if (reader.hidden) return;
  book.style.removeProperty("--book-scale");
  book.style.removeProperty("--uniform-page-height");
  viewport.style.removeProperty("height");
  if (!fitDesktop.matches) return;

  // Measurement uses the same page width as the visible spread.
  book.classList.add("measuring");
  const pageHeight = Math.ceil(
    Math.max(...spreads.map((spread) => spread.offsetHeight)),
  );
  book.classList.remove("measuring");
  book.style.setProperty("--uniform-page-height", `${pageHeight + 8}px`);
  const bookHeight = book.offsetHeight;
  const top = viewport.getBoundingClientRect().top + window.scrollY;
  const bottomSpacing =
    parseFloat(getComputedStyle(footer).marginTop) +
    parseFloat(getComputedStyle(reader.parentElement).paddingBottom);
  const available =
    window.innerHeight - top - footer.offsetHeight - bottomSpacing;
  const scale = Math.min(1, Math.max(0.88, available / bookHeight));
  book.style.setProperty("--book-scale", scale.toFixed(4));
  viewport.style.height = `${Math.ceil(bookHeight * scale)}px`;
}

function showBook(focusHeading = false) {
  const requestedId = window.location.hash.slice(1);
  const showDemo = requestedId === "demo";
  const id = showDemo ? demoSpreadId : requestedId;
  const index = spreads.findIndex((spread) => spread.id === id);
  const oldIndex = current;
  if (index === current && (index !== -1 || !cover.hidden)) {
    if (showDemo) focusDemo();
    return;
  }
  current = index;
  if (id !== demoSpreadId && isDemoMaximized()) closeDemo();
  if (index === -1) {
    clearTurn();
    cover.hidden = false;
    reader.hidden = true;
    if (focusHeading)
      cover.querySelector(".cover-hit").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  cover.hidden = true;
  reader.hidden = false;
  if (oldIndex >= 0 && oldIndex !== index)
    animatePage(spreads[oldIndex], spreads[index], index > oldIndex);
  for (const spread of spreads) spread.hidden = spread.id !== id;
  for (const link of links) {
    if (link.dataset.chapterLink === id)
      link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  previous.href = index === 0 ? "#portada" : `#${spreads[index - 1].id}`;
  previous.textContent =
    index === 0 ? "← Portada" : `← ${labels[index - 1][0]}`;
  next.href =
    index === spreads.length - 1 ? "#portada" : `#${spreads[index + 1].id}`;
  next.textContent =
    index === spreads.length - 1
      ? "Cerrar libro →"
      : `${labels[index + 1][0]} →`;
  status.textContent = `${labels[index][0]} · ${labels[index][1]}`;
  chapterSelect.value = id;
  if (oldIndex < 0) {
    fitBook();
    if (focusHeading) animateCover();
  }
  if (showDemo) {
    focusDemo();
  } else {
    if (focusHeading)
      spreads[index].querySelector("h2").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}
function focusDemo() {
  demoLaunch.focus({ preventScroll: true });
  demoPanel.scrollIntoView({ block: "nearest", behavior: "instant" });
}

chapterSelect.addEventListener("change", () => {
  window.location.hash = chapterSelect.value;
});
window.addEventListener("hashchange", () => showBook(true));
window.addEventListener("keydown", (event) => {
  if (
    current < 0 ||
    event.defaultPrevented ||
    event.altKey ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey
  )
    return;
  if (isDemoMaximized() || document.querySelector("dialog[open]")) return;
  if (
    event.target instanceof Element &&
    event.target.closest('a,button,input,textarea,select,[tabindex="0"]')
  )
    return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    window.location.hash = next.hash;
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    window.location.hash = previous.hash;
  }
});
function isDemoPopoverOpen() {
  return (
    typeof demoPanel.showPopover === "function" &&
    demoPanel.matches(":popover-open")
  );
}

function isDemoMaximized() {
  return document.fullscreenElement === demoPanel || isDemoPopoverOpen();
}

function updateDemoButton() {
  const maximized = isDemoMaximized();
  demoMaximize.hidden = !maximized;
  demoLaunch.hidden = maximized;
  demoLoading.hidden = !maximized || !demoFrame.hidden;
  demoFrame.inert = !maximized;
  demoFrame.tabIndex = maximized ? 0 : -1;
  if (maximized) demoMaximize.focus({ preventScroll: true });
  else if (current >= 0 && spreads[current].id === demoSpreadId)
    demoLaunch.focus({ preventScroll: true });
}

async function closeDemo() {
  if (document.fullscreenElement === demoPanel) await document.exitFullscreen();
  else if (isDemoPopoverOpen()) demoPanel.hidePopover();
  demoPanel.removeAttribute("popover");
  updateDemoButton();
}

demoMaximize.addEventListener("click", closeDemo);
demoLaunch.addEventListener("click", async () => {
  if (!demoFrame.hasAttribute("src")) {
    demoFrame.addEventListener(
      "load",
      () => {
        demoFrame.hidden = false;
        demoPreview.hidden = true;
        demoLoading.hidden = true;
      },
      { once: true },
    );
    demoFrame.src = demoFrame.dataset.src;
  }
  try {
    await demoPanel.requestFullscreen();
  } catch {
    // A top-layer preview preserves the iframe even if fullscreen is denied.
    if (typeof demoPanel.showPopover === "function") {
      demoPanel.setAttribute("popover", "manual");
      demoPanel.showPopover();
    } else window.open(demoFrame.dataset.src, "_blank", "noopener");
  }
  updateDemoButton();
});
document.addEventListener("fullscreenchange", updateDemoButton);
demoPanel.addEventListener("toggle", updateDemoButton);
new ResizeObserver(() => {
  if (demoViewport.clientWidth > 0)
    demoViewport.style.setProperty(
      "--demo-scale",
      demoViewport.clientWidth / 1100,
    );
}).observe(demoViewport);
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isDemoPopoverOpen()) closeDemo();
});

showBook();
document.fonts.ready.then(fitBook);
let resizeFrame;
window.addEventListener("resize", () => {
  clearTurn();
  window.cancelAnimationFrame(resizeFrame);
  resizeFrame = window.requestAnimationFrame(fitBook);
});
