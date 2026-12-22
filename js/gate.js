(() => {
  const STORAGE_KEY = "cohort2-learning-access-v1";
  const EXPECTED =
    "7a06f2b83c359891078f7f13bb4181146ed0ba23b9ff3c185c1165cbe12e3564";
  const root = document.documentElement;
  const mode = root.getAttribute("data-gate-mode") || "protect";
  const destination = root.getAttribute("data-gate-destination") || "learn/index.html";

  const unlocked = () => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (_) {
      return false;
    }
  };

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function unlock() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (_) {}
    root.classList.remove("portal-locked");
    const gate = document.getElementById("access-gate");
    if (gate) gate.remove();
    if (mode === "entry") {
      location.href = destination;
    }
  }

  function renderGate() {
    if (document.getElementById("access-gate")) return;
    root.classList.add("portal-locked");
    const gate = document.createElement("div");
    gate.id = "access-gate";
    gate.setAttribute("role", "dialog");
    gate.setAttribute("aria-modal", "true");
    gate.setAttribute("aria-labelledby", "access-gate-title");
    gate.innerHTML =
      '<div class="access-gate-card">' +
      '<p class="access-gate-eyebrow">人を動かす立場になった人のための<br><span class="access-gate-nowrap">やわらかロジカルシンキング</span></p>' +
      '<h1 id="access-gate-title">学習ページ</h1>' +
      "<p>受講案内に記載されたパスワードを入力してください。</p>" +
      '<form id="access-gate-form">' +
      '<label for="access-password">パスワード</label>' +
      '<input id="access-password" name="password" type="password" autocomplete="current-password" required autofocus>' +
      '<button type="submit">学習ページへ進む</button>' +
      '<p id="access-gate-error" class="access-gate-error" role="alert" hidden>パスワードが違います。</p>' +
      "</form></div>";
    document.body.prepend(gate);

    const form = document.getElementById("access-gate-form");
    const input = document.getElementById("access-password");
    const error = document.getElementById("access-gate-error");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      error.hidden = true;
      try {
        const hash = await sha256Hex(input.value);
        if (hash === EXPECTED) {
          unlock();
          return;
        }
        error.textContent = "パスワードが違います。";
      } catch (_) {
        error.textContent = "この環境ではパスワードを確認できません。";
      }
      error.hidden = false;
      input.select();
    });
  }

  if (mode !== "entry" && unlocked()) {
    root.classList.remove("portal-locked");
    return;
  }

  root.classList.add("portal-locked");

  if (document.body) {
    renderGate();
  } else {
    document.addEventListener("DOMContentLoaded", renderGate, { once: true });
  }
})();
