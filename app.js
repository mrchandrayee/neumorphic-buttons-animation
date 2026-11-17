(() => {
  const playRelief = document.querySelector("#playRelief");
  const playButton = document.querySelector("#playButton");
  const shareRelief = document.querySelector("#shareRelief");
  const shareButton = document.querySelector("#shareButton");
  const barsPath = document.querySelector(".data-bars");
  const toastNode = document.querySelector("#toast");

  const BARS = 12;
  const TRI = [[9.2,7.6],[12.8,9.8],[12.8,14.2],[9.2,16.4],
    [12.8,9.8],[16.4,12],[16.4,12],[12.8,14.2]];
  let playing = false;
  let raf = 0;
  let startedAt = 0;
  let lastToast = 0;

  function toast(message) {
    toastNode.textContent = message;
    toastNode.classList.add("show");
    clearTimeout(lastToast);
    lastToast = setTimeout(() => toastNode.classList.remove("show"), 1800);
  }

  // The source clip shows the play glyph transforming into twelve
  // analyser-style bars. This standalone version animates sample levels.
  function drawBars(time) {
    const seconds = (time - startedAt) / 1000;
    let d = "";
    for (let i = 0; i < BARS; i++) {
      const wave = Math.abs(
        Math.sin(seconds * 3.2 + i * 0.72) *
        Math.cos(seconds * 1.7 - i * 0.31)
      );
      const level = 0.18 + wave * 0.82;
      const h = 9.4 * level;
      const x = 4 + i * 7.5;
      d += `M${x.toFixed(1)} ${(12 - h).toFixed(2)}v${(2 * h).toFixed(2)}`;
    }
    barsPath.setAttribute("d", d);
    if (playing) raf = requestAnimationFrame(drawBars);
  }

  function setPlaying(next) {
    playing = next;
    playRelief.classList.toggle("is-playing", playing);
    playButton.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
    if (playing) {
      startedAt = performance.now();
      raf = requestAnimationFrame(drawBars);
      toast("Playing visualizer");
    } else {
      cancelAnimationFrame(raf);
      barsPath.setAttribute("d", Array.from({ length: BARS }, (_, i) => {
        const x = 4 + i * 7.5;
        return `M${x} 12v0`;
      }).join(""));
      toast("Visualizer paused");
    }
  }

  playButton.addEventListener("click", () => setPlaying(!playing));

  shareButton.addEventListener("click", () => {
    const opening = !shareRelief.classList.contains("is-open");
    shareRelief.classList.toggle("is-open", opening);
    shareButton.setAttribute("aria-label", opening ? "Close share options" : "Share");
  });

  shareRelief.querySelectorAll("[data-social]").forEach(item => {
    item.addEventListener("click", async event => {
      event.stopPropagation();
      const target = item.dataset.social;
      if (target === "Copy link") {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast("Page link copied");
        } catch {
          toast("Copy is unavailable in this browser context");
        }
      } else {
        toast(`Share via ${target} selected`);
      }
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      shareRelief.classList.remove("is-open");
      shareButton.setAttribute("aria-label", "Share");
      if (playing) setPlaying(false);
    }
  });

  // Keep the visible play triangle proportions used by the screen demo.
  playButton.dataset.glyphPoints = TRI.flat().join(",");
})();