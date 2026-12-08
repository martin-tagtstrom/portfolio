(() => {
  const KEY = "mt-unlocked";
  const HASH = "c7b9caeeebbb038a1fbb370484a49730321eba48f6f2da952e058d3ddfa37097";
  const root = document.documentElement;

  const sha256 = async (text) => {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  };

  const unlock = () => {
    try { localStorage.setItem(KEY, "1"); } catch {}
    root.classList.remove("locked");
    document.querySelector(".gate")?.remove();
  };

  const check = async (value) => (await sha256(value.trim())) === HASH;

  const params = new URLSearchParams(location.search);
  const fromUrl = params.get("key");
  if (fromUrl !== null) {
    params.delete("key");
    const qs = params.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  if (!root.classList.contains("locked")) return;

  const build = () => {
    const gate = document.createElement("div");
    gate.className = "gate";
    gate.innerHTML = `
      <h1 class="display hero-title"><span>Martin Tägtström</span><span>Product Experience Design.</span></h1>
      <form class="gate-form" novalidate>
        <label for="gate-input">This portfolio is password protected.</label>
        <div class="gate-row">
          <input id="gate-input" type="password" autocomplete="current-password" placeholder="Password" required>
          <button type="submit" aria-label="Enter">→</button>
        </div>
        <p class="gate-msg" role="alert" aria-live="assertive"></p>
      </form>
      <div class="meta-row">
        <span>Need access? Get in touch.</span>
        <a href="mailto:mtagtstrom@gmail.com">mtagtstrom@gmail.com</a>
        <a href="tel:+46701433074">+46 70 143 30 74</a>
      </div>`;
    document.body.prepend(gate);
    const form = gate.querySelector("form");
    const input = gate.querySelector("input");
    const msg = gate.querySelector(".gate-msg");
    input.focus();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (await check(input.value)) return unlock();
      msg.textContent = "Wrong password. Try again.";
      form.classList.remove("shake");
      void form.offsetWidth;
      form.classList.add("shake");
      input.select();
    });
  };

  (async () => {
    if (fromUrl && (await check(fromUrl))) return unlock();
    if (document.body) build();
    else document.addEventListener("DOMContentLoaded", build);
  })();
})();
