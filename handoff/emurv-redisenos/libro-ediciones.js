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
let openingLayer;
let openingFinish;

function clearTurn() {
  clearOpening();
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

// The photographic cover contains the spine, page edge and ribbon as well as
// the front board. These fractions isolate its flat board for the hinged face.
const boardCrop = { x: 0.065, y: 0.037, width: 0.9, height: 0.865 };

function captureCover() {
  const original = cover.querySelector(".closed-book");
  const bounds = original.getBoundingClientRect();
  const width = original.offsetWidth;
  const height = original.offsetHeight;
  if (!width || !height) return null;
  const matrix = new DOMMatrixReadOnly(getComputedStyle(original).transform);
  const angle = Math.atan2(matrix.b, matrix.a);
  const centerX = bounds.x + bounds.width / 2;
  const centerY = bounds.y + bounds.height / 2;
  const artwork = original.cloneNode(true);
  artwork.querySelector(".cover-hit").remove();
  const image = artwork.querySelector(".book-object");
  const originalImage = original.querySelector(".book-object");
  image.src = originalImage.currentSrc || originalImage.src;
  image.removeAttribute("srcset");
  image.removeAttribute("sizes");
  artwork.inert = true;
  return { artwork, width, height, centerX, centerY, angle };
}

function openingPart(parent, className) {
  const part = document.createElement("div");
  part.className = className;
  parent.append(part);
  return part;
}

function openingArtwork(parent, source, className, styles) {
  const artwork = source.artwork.cloneNode(true);
  artwork.classList.add(className);
  Object.assign(artwork.style, {
    width: `${source.width}px`,
    height: `${source.height}px`,
    ...styles,
  });
  parent.append(artwork);
  return artwork;
}

function openingPage(parent, spread, side, x, y) {
  const original = spread.querySelector(side);
  const rect = original.getBoundingClientRect();
  const slot = openingPart(parent, "opening-page-slot");
  Object.assign(slot.style, {
    left: `${x}px`,
    top: `${y}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  });
  const page = clonePage(spread, side);
  Object.assign(page.style, {
    width: `${original.offsetWidth}px`,
    height: `${original.offsetHeight}px`,
    minHeight: "0",
    transform: `scale(${rect.width / original.offsetWidth}, ${rect.height / original.offsetHeight})`,
  });
  slot.append(page);
  return slot;
}

function clearOpening(finish = false) {
  if (!openingLayer) return;
  const onFinish = openingFinish;
  openingFinish = null;
  openingLayer.remove();
  openingLayer = null;
  reader.classList.remove("opening-reader");
  reader.inert = false;
  if (finish) onFinish?.();
}

function animateCover(source, spread, onFinish) {
  if (!source || reducedMotion.matches) return false;
  const bounds = book.getBoundingClientRect();
  const left = spread.querySelector(".verso").getBoundingClientRect();
  const right = spread.querySelector(".recto").getBoundingClientRect();
  const stacked = !desktop.matches;
  const hingeX = stacked ? bounds.left : right.left;
  const top = bounds.top;
  const width = stacked ? bounds.width : bounds.right - hingeX;
  const height = stacked
    ? left.bottom - top + (right.top - left.bottom)
    : bounds.height;
  if (width <= 0 || height <= 0) return false;

  // FLIP: measure the real closed book and final reader once. Only the
  // transform of this temporary, noninteractive scene changes during motion.
  const offsetX = (boardCrop.x - 0.5) * source.width;
  const offsetY = (boardCrop.y - 0.5) * source.height;
  const cos = Math.cos(source.angle);
  const sin = Math.sin(source.angle);
  const startX = source.centerX + offsetX * cos - offsetY * sin;
  const startY = source.centerY + offsetX * sin + offsetY * cos;
  const startScaleX = (source.width * boardCrop.width) / width;
  const startScaleY = (source.height * boardCrop.height) / height;
  const artScaleX = 1 / startScaleX;
  const artScaleY = 1 / startScaleY;
  const layer = document.createElement("div");
  layer.className = `opening-layer${stacked ? " opening-stacked" : ""}`;
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  const scene = openingPart(layer, "opening-scene");
  Object.assign(scene.style, {
    left: `${hingeX}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
  });
  scene.style.setProperty(
    "--opening-start",
    `translate(${startX - hingeX}px, ${startY - top}px) rotate(${source.angle}rad) scale(${startScaleX}, ${startScaleY})`,
  );
  scene.style.setProperty(
    "--opening-depth",
    `${Math.max(1600, width * 5.8)}px`,
  );
  if (!stacked && window.innerHeight < 560) {
    const safeTop =
      document.querySelector(".book-top").getBoundingClientRect().bottom + 12;
    const middleScale = Math.min(
      1,
      (window.innerHeight - safeTop - 14) / height,
      (window.innerWidth - 32) / (width * 2),
    );
    scene.classList.add("opening-compact");
    scene.style.setProperty(
      "--opening-middle",
      `translate(0, ${safeTop - top}px) scale(${middleScale})`,
    );
  }
  openingPart(scene, "opening-desk-shadow");
  const base = openingPart(scene, "opening-base");
  openingPart(base, "opening-block");
  const visiblePage = stacked ? left : right;
  openingPage(
    base,
    spread,
    stacked ? ".verso" : ".recto",
    visiblePage.left - hingeX,
    visiblePage.top - top,
  );
  openingPart(base, "opening-page-shadow");
  const binding = openingArtwork(scene, source, "opening-binding-art", {
    left: `${-source.width * boardCrop.x * artScaleX}px`,
    top: `${-source.height * boardCrop.y * artScaleY}px`,
    transform: `translateZ(2px) scale(${artScaleX}, ${artScaleY})`,
  });
  binding.querySelector(".cover-print").remove();
  openingPart(scene, "opening-spine");
  openingPart(scene, "opening-ribbon");

  if (!stacked) {
    const leafFront = openingPart(scene, "opening-leaf-front-plane");
    openingPart(leafFront, "opening-face opening-leaf-front");
  }

  const boardFront = openingPart(scene, "opening-board-front-plane");
  const front = openingPart(boardFront, "opening-face opening-board-front");
  openingArtwork(front, source, "opening-board-art", {
    left: `${-source.width * boardCrop.x * artScaleX}px`,
    top: `${-source.height * boardCrop.y * artScaleY}px`,
    transform: `scale(${artScaleX}, ${artScaleY})`,
  });
  openingPart(boardFront, "opening-board-edge");
  const boardBack = openingPart(scene, "opening-board-back-plane");
  openingPart(boardBack, "opening-face opening-board-back");
  openingPart(boardBack, "opening-board-edge");
  if (!stacked) {
    // Separate planes on opposite sides of the hinge avoid nested backface
    // compositing errors in WebKit while giving both sides the same trajectory.
    const leafBack = openingPart(scene, "opening-leaf-back-plane");
    const back = openingPart(leafBack, "opening-face opening-leaf-back");
    openingPage(
      back,
      spread,
      ".verso",
      left.left - (hingeX - width),
      left.top - top,
    );
  }
  openingArtwork(layer, source, "opening-original", {
    left: `${source.centerX - source.width / 2}px`,
    top: `${source.centerY - source.height / 2}px`,
    transform: `rotate(${source.angle}rad)`,
  });

  openingLayer = layer;
  openingFinish = onFinish;
  reader.inert = true;
  reader.classList.add("opening-reader");
  document.body.append(layer);
  layer.addEventListener("animationend", (event) => {
    if (event.target !== layer || openingLayer !== layer) return;
    clearOpening(true);
  });
  return true;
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
  const aliases = {
    maquina: "arquitectura",
    origen: "contexto",
    rendimiento: "resultados",
    interfaz: "entorno",
    estado: "resultados",
  };
  let requestedId = window.location.hash.slice(1);
  const chapter = Object.hasOwn(aliases, requestedId)
    ? aliases[requestedId]
    : null;
  if (chapter) {
    requestedId = chapter;
    history.replaceState(history.state, "", `#${chapter}`);
  }
  const showDemo = requestedId === "demo";
  const id = showDemo ? demoSpreadId : requestedId;
  const index = spreads.findIndex((spread) => spread.id === id);
  const oldIndex = current;
  if (index === current && (index !== -1 || !cover.hidden)) {
    if (showDemo) {
      if (openingLayer) openingFinish = focusDemo;
      else focusDemo();
    }
    return;
  }
  const source =
    oldIndex < 0 && index >= 0 && focusHeading && !reducedMotion.matches
      ? captureCover()
      : null;
  clearOpening();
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
  }
  const finishNavigation = () => {
    if (showDemo) focusDemo();
    else if (focusHeading)
      spreads[index].querySelector("h2").focus({ preventScroll: true });
  };
  window.scrollTo({ top: 0, behavior: "instant" });
  if (!animateCover(source, spreads[index], finishNavigation))
    finishNavigation();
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
  if (event.key === "Escape" && openingLayer) {
    clearOpening(true);
    return;
  }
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

// The canonical project page plays the logo intro, then opens the book once.
// Replacing rather than pushing the hash keeps Back pointed at the portfolio.
async function openOnArrival() {
  if (!document.body.hasAttribute("data-auto-open") || location.hash) return;
  if (document.documentElement.classList.contains("emurv-arranque")) {
    await new Promise((resolve) => {
      const finish = () => {
        window.removeEventListener("emurv:intro-complete", finish);
        window.removeEventListener("emurv:intro-timeout", finish);
        resolve();
      };
      window.addEventListener("emurv:intro-complete", finish);
      window.addEventListener("emurv:intro-timeout", finish);
    });
  }
  if (!reducedMotion.matches) {
    await Promise.allSettled([
      cover.querySelector(".book-object").decode(),
      document.fonts.ready,
    ]);
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  if (location.hash || current !== -1 || cover.hidden) return;
  history.replaceState(history.state, "", "#indice");
  showBook(true);
}

showBook();
document.fonts.ready.then(fitBook);
void openOnArrival();
let resizeFrame;
reducedMotion.addEventListener("change", () => clearOpening(true));
window.addEventListener("resize", () => {
  clearOpening(true);
  clearTurn();
  window.cancelAnimationFrame(resizeFrame);
  resizeFrame = window.requestAnimationFrame(fitBook);
});
