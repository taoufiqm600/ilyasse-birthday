(() => {
  if (document.getElementById("birthday-music")) return;

  const player = document.createElement("aside");
  player.id = "birthday-music";
  player.className = "birthday-music";
  player.setAttribute("role", "group");
  player.setAttribute("aria-label", "Musique douce");
  player.innerHTML = `
    <span class="music-mark" aria-hidden="true">
      <span class="music-note">♪</span>
      <span class="music-bars"><i></i><i></i><i></i></span>
    </span>
    <span class="music-copy">
      <span class="music-title">Une douce mélodie</span>
      <span class="music-status" data-music-status aria-live="polite" aria-atomic="true">Appuyez pour écouter</span>
    </span>
    <button class="music-toggle" type="button" data-music-toggle aria-label="Lancer la musique" title="Lancer la musique">
      <svg data-icon="play" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 5 12 7-12 7z"/></svg>
      <svg data-icon="pause" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5v14"/><path d="M15 5v14"/></svg>
    </button>
    <button class="music-mute" type="button" data-music-mute aria-label="Couper le son" aria-pressed="false" title="Couper le son">
      <svg data-icon="volume" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>
      <svg data-icon="muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6"/><path d="m21 9-5 6"/></svg>
    </button>
  `;
  document.body.append(player);

  function updateLightboxVisibility() {
    const lightboxOpen = Boolean(document.querySelector('[role="dialog"]'));
    player.classList.toggle("is-lightbox-open", lightboxOpen);
    if (lightboxOpen) player.setAttribute("aria-hidden", "true");
    else player.removeAttribute("aria-hidden");
  }

  new MutationObserver(updateLightboxVisibility).observe(document.body, {
    childList: true,
    subtree: true,
  });
  updateLightboxVisibility();

  const playButton = player.querySelector("[data-music-toggle]");
  const muteButton = player.querySelector("[data-music-mute]");
  const status = player.querySelector("[data-music-status]");
  const musicUrl = new URL("./public/audio/baby-lullaby.mp3", document.baseURI);
  const useLicensedRecording = false;
  const tune = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33];
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  const audioFile = new Audio();
  audioFile.loop = true;
  audioFile.preload = "none";
  audioFile.volume = 0.24;

  let audioContext;
  let masterGain;
  let noteTimer;
  let noteIndex = 0;
  let preferenceStorageAvailable = true;
  let isPlaying = false;
  let isMuted = readPreference("ilyasse-music-muted") === "true";
  const wasPreviouslyPlaying = readPreference("ilyasse-music-preferred") === "true";

  if (wasPreviouslyPlaying) status.textContent = "Touchez lecture pour reprendre";

  muteButton.setAttribute("aria-pressed", String(isMuted));
  if (isMuted) {
    muteButton.setAttribute("aria-label", "Activer le son");
    muteButton.title = "Activer le son";
  }

  function readPreference(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      preferenceStorageAvailable = false;
      return null;
    }
  }

  function savePreference(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      preferenceStorageAvailable = false;
    }
  }

  function updateControls(message) {
    player.classList.toggle("is-playing", isPlaying);
    playButton.setAttribute("aria-label", isPlaying ? "Mettre la musique en pause" : "Lancer la musique");
    playButton.title = isPlaying ? "Mettre la musique en pause" : "Lancer la musique";
    muteButton.setAttribute("aria-pressed", String(isMuted));
    muteButton.setAttribute("aria-label", isMuted ? "Activer le son" : "Couper le son");
    muteButton.title = isMuted ? "Activer le son" : "Couper le son";
    if (message) status.textContent = message;
    if (!preferenceStorageAvailable) status.textContent = `${status.textContent} · préférence non mémorisée`;
  }

  function makeTone(frequency, start, duration, type, loudness) {
    const oscillator = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.linearRampToValueAtTime(loudness, start + 0.045);
    envelope.gain.exponentialRampToValueAtTime(loudness * 0.48, start + duration * 0.55);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playNextNote() {
    if (!isPlaying || !audioContext || audioContext.state !== "running") return;
    const frequency = tune[noteIndex % tune.length];
    const start = audioContext.currentTime + 0.04;
    makeTone(frequency, start, 1.45, "sine", 0.21);
    makeTone(frequency * 2, start + 0.015, 0.95, "sine", 0.035);
    if (noteIndex % 4 === 0) makeTone(frequency / 2, start, 1.8, "triangle", 0.08);
    noteIndex += 1;
    noteTimer = window.setTimeout(playNextNote, 1080);
  }

  function startOriginalLullaby() {
    if (!AudioContextClass) {
      isPlaying = false;
      updateControls("La musique n’est pas prise en charge par ce navigateur");
      return;
    }
    if (!audioContext || audioContext.state === "closed") {
      audioContext = new AudioContextClass();
      masterGain = audioContext.createGain();
      masterGain.gain.value = isMuted ? 0 : 0.075;
      masterGain.connect(audioContext.destination);
      noteIndex = 0;
    }
    audioContext.resume().then(() => {
      if (isPlaying && !audioFile.src) playNextNote();
    }).catch(() => {
      isPlaying = false;
      updateControls("Impossible de démarrer la musique. Réessayez.");
    });
  }

  function stopOriginalLullaby() {
    window.clearTimeout(noteTimer);
    noteTimer = undefined;
    if (audioContext && audioContext.state === "running") audioContext.suspend();
  }

  async function switchToOptionalAudio() {
    if (!isPlaying || !useLicensedRecording) return;
    audioFile.src = musicUrl.href;
    audioFile.muted = isMuted;
    try {
      await audioFile.play();
      stopOriginalLullaby();
      updateControls("Votre berceuse préférée");
    } catch {
      audioFile.removeAttribute("src");
      audioFile.load();
      startOriginalLullaby();
      updateControls("Mélodie douce créée pour Ilyasse");
    }
  }

  function startMusic() {
    isPlaying = true;
    savePreference("ilyasse-music-preferred", "true");
    updateControls("Mélodie douce créée pour Ilyasse");
    startOriginalLullaby();
    if (isPlaying && useLicensedRecording) switchToOptionalAudio();
  }

  function pauseMusic() {
    isPlaying = false;
    savePreference("ilyasse-music-preferred", "false");
    window.clearTimeout(noteTimer);
    if (audioFile.src) audioFile.pause();
    if (audioContext && audioContext.state === "running") audioContext.suspend();
    updateControls("La musique est en pause");
  }

  playButton.addEventListener("click", () => {
    if (isPlaying) pauseMusic();
    else startMusic();
  });

  muteButton.addEventListener("click", () => {
    isMuted = !isMuted;
    savePreference("ilyasse-music-muted", String(isMuted));
    audioFile.muted = isMuted;
    if (masterGain && audioContext && audioContext.state !== "closed") {
      masterGain.gain.setTargetAtTime(isMuted ? 0 : 0.075, audioContext.currentTime, 0.08);
    }
    updateControls(isMuted ? "Son coupé" : (isPlaying ? "Mélodie douce créée pour Ilyasse" : "Appuyez pour écouter"));
  });

  document.addEventListener("visibilitychange", () => {
    if (!isPlaying || !audioContext) return;
    if (document.hidden && audioContext.state === "running") audioContext.suspend();
    if (!document.hidden && audioContext.state === "suspended") {
      audioContext.resume().then(() => {
        if (isPlaying && !noteTimer && !audioFile.src) playNextNote();
      }).catch(() => updateControls("Appuyez sur lecture pour reprendre"));
    }
  });
})();
