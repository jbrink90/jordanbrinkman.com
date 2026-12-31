const samples = document.querySelectorAll(".voice-sample audio");
const message = document.querySelector(".voice-error");

for (const audio of samples) {
  const card = audio.closest(".voice-sample");
  const name = card.querySelector(".voice-name").textContent;
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", "Play " + name);

  // Each value is the relative loudness of one slice of the original WAV.
  const peaks = audio.dataset.peaks.split(" ").map(Number);
  const wave = document.createElement("div");
  wave.className = "voice-wave";
  const canvas = document.createElement("canvas");
  canvas.width = peaks.length * 10;
  canvas.height = 72;
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("2d");
  const seek = document.createElement("input");
  seek.type = "range";
  seek.min = 0;
  seek.step = "0.01";
  seek.value = 0;
  seek.disabled = true;
  seek.setAttribute("aria-label", "Seek in " + name);
  wave.append(canvas, seek);

  function draw() {
    const elapsed = audio.ended ? 0 : audio.currentTime;
    seek.value = elapsed;
    seek.setAttribute("aria-valuetext", elapsed.toFixed(1) + " seconds");
    const progress = audio.duration ? elapsed / audio.duration : 0;
    context.clearRect(0, 0, canvas.width, canvas.height);
    peaks.forEach((height, index) => {
      context.fillStyle = index < progress * peaks.length ? "#59ffb9" : "#76a892";
      context.fillRect(index * 10, 36 - height, 6, height * 2);
    });
    if (!audio.paused) requestAnimationFrame(draw);
  }

  function stopped() {
    card.classList.remove("playing");
    button.setAttribute("aria-label", "Play " + name);
    draw();
  }

  button.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    message.textContent = "";
    for (const other of samples) {
      if (other !== audio && !other.paused) other.pause();
    }
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "AbortError") {
        message.textContent = "Couldn’t play " + name + ". Try opening the recording directly.";
        audio.hidden = false;
        audio.controls = true;
        card.classList.remove("enhanced");
        wave.remove();
        button.remove();
      }
    }
  });
  // Some browsers can play FLAC but expose no seekable range.
  function updateSeekRange() {
    if (audio.seekable.length && audio.seekable.end(0) > 0) {
      seek.max = audio.seekable.end(0);
      seek.disabled = false;
    }
  }
  audio.addEventListener("canplay", updateSeekRange);
  audio.addEventListener("progress", updateSeekRange);
  audio.addEventListener("play", () => {
    card.classList.add("playing");
    button.setAttribute("aria-label", "Pause " + name);
    draw();
  });
  audio.addEventListener("pause", stopped);
  audio.addEventListener("ended", stopped);
  seek.addEventListener("input", () => {
    audio.currentTime = Number(seek.value);
    if (audio.paused) draw();
  });
  card.prepend(button);
  card.append(wave);
  card.classList.add("enhanced");
  audio.hidden = true;
  audio.controls = false;
  draw();
}
