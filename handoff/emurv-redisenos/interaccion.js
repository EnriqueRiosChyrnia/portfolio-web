const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const image = lightbox.querySelector("img");
  for (const link of document.querySelectorAll(".zoom")) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      image.src = link.href;
      image.hidden = false;
      image.alt = link.querySelector("img").alt;
      lightbox.showModal();
    });
  }
  lightbox
    .querySelector(".close")
    .addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const states = [
  {
    pc: "0x00400000",
    t0: 0,
    t1: 0,
    explanation: "El PC señala la primera instrucción.",
  },
  {
    pc: "0x00400004",
    t0: 5,
    t1: 0,
    explanation: "addi carga 5 en t0. El PC avanza cuatro bytes.",
  },
  {
    pc: "0x00400008",
    t0: 8,
    t1: 0,
    explanation: "addi suma 3 al valor anterior de t0.",
  },
  {
    pc: "0x0040000C",
    t0: 8,
    t1: 16,
    explanation:
      "add suma t0 consigo mismo y guarda 16 en t1. Fin del fragmento.",
  },
];
for (const trace of document.querySelectorAll("[data-trace]")) {
  let step = 0;
  const next = trace.querySelector("[data-step]");
  const render = () => {
    const state = states[step];
    for (const key of ["pc", "t0", "t1", "explanation"]) {
      trace.querySelector(`[data-${key}]`).textContent = state[key];
    }
    for (const row of trace.querySelectorAll("[data-instruction]")) {
      const index = Number(row.dataset.instruction);
      row.classList.toggle("current", index === step);
      row.classList.toggle("done", index < step);
      if (index === step) row.setAttribute("aria-current", "step");
      else row.removeAttribute("aria-current");
    }
    next.disabled = step === states.length - 1;
  };
  next.addEventListener("click", () => {
    step++;
    render();
  });
  trace.querySelector("[data-reset]").addEventListener("click", () => {
    step = 0;
    render();
  });
  render();
}
for (const button of document.querySelectorAll("[data-demo]")) {
  button.addEventListener("click", () => {
    const target = button.parentElement.querySelector(".demo-target");
    if (target.firstChild) {
      target.replaceChildren();
      button.textContent = "Cargar demo aquí ↓";
      button.setAttribute("aria-expanded", "false");
      return;
    }
    const frame = document.createElement("iframe");
    frame.src = button.dataset.demo;
    frame.title = "Demo web interactiva de EmuRV";
    target.append(frame);
    button.textContent = "Cerrar demo ↑";
    button.setAttribute("aria-expanded", "true");
  });
  button.setAttribute("aria-expanded", "false");
}
for (const gallery of document.querySelectorAll("[data-theme-gallery]")) {
  const buttons = gallery.querySelectorAll(".theme-choice");
  const figure = gallery.querySelector(".theme-shot");
  const link = figure.querySelector(".zoom");
  const image = link.querySelector("img");
  const caption = figure.querySelector("[data-theme-caption]");
  for (const choice of buttons) {
    choice.addEventListener("click", () => {
      const name = choice.dataset.themeName;
      const source = choice.dataset.themeSrc;
      image.src = source;
      image.alt = `Captura del tema ${name} de EmuRV`;
      link.href = source;
      link.setAttribute("aria-label", `Ampliar captura del tema ${name}`);
      caption.textContent = `${name} · captura original`;
      for (const button of buttons)
        button.setAttribute("aria-pressed", String(button === choice));
    });
  }
}
