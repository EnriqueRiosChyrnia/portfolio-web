(() => {
  const intro = document.getElementById("ryguasu-intro");
  const video = document.getElementById("architecture-animation");
  const skip = document.getElementById("ryguasu-intro-skip");
  const sound = document.getElementById("ryguasu-intro-sound");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (reducedMotion.matches || typeof intro.showModal !== "function") return;

  let timeout = window.setTimeout(dismiss, 3000);

  function dismiss() {
    if (intro.open) intro.close();
  }

  intro.addEventListener("close", () => {
    window.clearTimeout(timeout);
    video.pause();
    reducedMotion.removeEventListener("change", dismiss);
    window.removeEventListener("pagehide", dismiss);
  }, { once: true });
  reducedMotion.addEventListener("change", dismiss);
  window.addEventListener("pagehide", dismiss, { once: true });
  skip.addEventListener("click", dismiss);
  sound.addEventListener("click", () => {
    video.muted = !video.muted;
    sound.setAttribute("aria-pressed", String(!video.muted));
    sound.classList.toggle("inv", !video.muted);
  });
  video.addEventListener("ended", dismiss, { once: true });
  video.addEventListener("error", dismiss, { once: true });
  video.addEventListener("playing", () => {
    if (!intro.open) return;
    window.clearTimeout(timeout);
    const duration = Number.isFinite(video.duration) ? video.duration : 5;
    timeout = window.setTimeout(dismiss, duration * 1000 + 1200);
    intro.classList.add("is-playing");
    sound.hidden = false;
  }, { once: true });

  intro.showModal();
  video.play().catch(dismiss);
})();
