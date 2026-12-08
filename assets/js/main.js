document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
if (header && toggle) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
  header.querySelectorAll(".site-nav a").forEach((a) =>
    a.addEventListener("click", () => {
      header.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    })
  );
}

const zoomable = document.querySelectorAll(".slide img, .tool img");
if (zoomable.length) {
  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML = '<img alt="">';
  document.body.append(dialog);
  const big = dialog.querySelector("img");
  zoomable.forEach((img) =>
    img.addEventListener("click", () => {
      big.src = img.dataset.full || img.currentSrc || img.src;
      big.alt = img.alt;
      dialog.showModal();
    })
  );
  dialog.addEventListener("click", () => dialog.close());
}

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -10% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}
