(() => {
  const video = document.getElementById("lecture-video");
  if (!video) return;
  const key = video.getAttribute("data-media-key") || "lesson01";
  const config = (window.COHORT2_MEDIA && window.COHORT2_MEDIA[key]) || { provider: "file" };
  const status = document.getElementById("video-status");
  const wrap = video.closest(".player-wrap") || video.parentElement;

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  if (config.provider === "file") {
    const source = video.querySelector("source");
    if (source && config.file) {
      source.src = config.file;
      video.load();
    }
    return;
  }

  if (config.provider === "youtube" && /^[A-Za-z0-9_-]{6,}$/.test(config.youtubeId || "")) {
    video.hidden = true;
    video.removeAttribute("src");
    video.querySelectorAll("source").forEach((s) => s.removeAttribute("src"));
    const frame = document.createElement("iframe");
    frame.id = "lecture-youtube";
    frame.title = "講義動画";
    frame.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(config.youtubeId) +
      "?enablejsapi=1&rel=0&playsinline=1";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.style.cssText = "display:block;width:100%;aspect-ratio:16/9;border:0;background:#000";
    wrap.appendChild(frame);

    const command = (func, args) => {
      if (!frame.contentWindow) return;
      frame.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: args || [] }), "*");
    };

    document.addEventListener(
      "click",
      (event) => {
        const seeker = event.target.closest("[data-time]");
        if (!seeker) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const time = Number(seeker.dataset.time);
        command("seekTo", [time, true]);
        command("playVideo");
        const buttons = [...document.querySelectorAll(".chapter-list button")];
        buttons.forEach((button) => {
          if (seeker.dataset.chapter && button.dataset.chapter === seeker.dataset.chapter) {
            button.setAttribute("aria-current", "true");
          } else if (seeker.dataset.chapter) {
            button.removeAttribute("aria-current");
          }
        });
        const fmt = (value) => {
          const total = Math.max(0, Math.floor(value));
          const h = String(Math.floor(total / 3600)).padStart(2, "0");
          const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
          const s = String(total % 60).padStart(2, "0");
          return `${h}:${m}:${s}`;
        };
        setStatus(`動画を ${fmt(time)} に移動しました。`);
        const section = document.getElementById("video-section");
        if (section) section.scrollIntoView({ block: "start", behavior: "smooth" });
      },
      true
    );
    return;
  }

  if (config.provider === "drive" && /^[A-Za-z0-9_-]{10,}$/.test(config.driveFileId || "")) {
    video.hidden = true;
    video.querySelectorAll("source").forEach((s) => s.removeAttribute("src"));
    const frame = document.createElement("iframe");
    frame.id = "lecture-drive";
    frame.title = "講義動画";
    frame.src = "https://drive.google.com/file/d/" + encodeURIComponent(config.driveFileId) + "/preview";
    frame.allow = "autoplay; fullscreen";
    frame.allowFullscreen = true;
    frame.style.cssText = "display:block;width:100%;aspect-ratio:16/9;border:0;background:#000";
    wrap.appendChild(frame);
    document.addEventListener(
      "click",
      (event) => {
        const seeker = event.target.closest("[data-time]");
        if (!seeker) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        setStatus("この配信方式では、チャプターの一覧から再生位置を移動できません。動画プレーヤーのシークバーで移動してください。");
      },
      true
    );
    return;
  }

  video.hidden = true;
  setStatus("動画の配信先が設定されていません。");
})();
