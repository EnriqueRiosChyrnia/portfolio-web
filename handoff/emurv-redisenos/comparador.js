for (const preview of document.querySelectorAll(".preview")) {
  const update = () =>
    preview.style.setProperty("--scale", preview.clientWidth / 1440);
  new ResizeObserver(update).observe(preview);
  update();
}
