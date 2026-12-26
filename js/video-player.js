/**
 * APEX ARCHIVE — Row 6 Interactive Playable Track Film (2.5:1 Cinema Canvas)
 * Çevrimdışı 100% sorunsuz çalışan, yüksek çözünürlüklü Ken Burns geçişli,
 * canlı telemetri HUD'lı ve isteğe bağlı motor ambiyanslı film oynatıcısı.
 */

(function initCinemaPlayer() {
  const canvas = document.getElementById('cinemaCanvas');
  const centerPlayBtn = document.getElementById('cinemaCenterPlay');
  const playToggleBtn = document.getElementById('cinemaPlayToggle');
  const restartBtn = document.getElementById('cinemaRestartBtn');
  const muteBtn = document.getElementById('cinemaMuteBtn');
  const scrubTrack = document.getElementById('cinemaScrub');
  const scrubFill = document.getElementById('cinemaScrubFill');
  const timeLabel = document.getElementById('cinemaTime');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const TOTAL_SECONDS = 32; // 4 scenes x 8s
  const SCENES = [
    { img: 'assets/images/mazda-787b.jpg', tag: 'LE MANS 1991 · 03:14', title: 'MAZDA 787B · R26B 4-ROTOR', speed: 342, rpm: 8900, gear: 5 },
    { img: 'assets/images/audi-quattro-s1-e2.jpg', tag: 'GRUP B 1985 · 17:42', title: 'AUDI SPORT QUATTRO S1 E2', speed: 214, rpm: 7800, gear: 6 },
    { img: 'assets/images/mercedes-clk-gtr.jpg', tag: 'FIA GT1 1998 · 15:08', title: 'MERCEDES-BENZ CLK GTR V12', speed: 334, rpm: 6950, gear: 6 },
    { img: 'assets/images/bmw-e46-m3-gtr.jpg', tag: 'NÜRBURGRING 2005 · 20:55', title: 'BMW E46 M3 GTR · P60B40 V8', speed: 288, rpm: 7500, gear: 6 }
  ];

  // Preload scene images
  const loadedImgs = SCENES.map((scene) => {
    const im = new Image();
    im.src = resolveAsset(scene.img);
    return im;
  });

  let isPlaying = false;
  let currentTime = 0; // seconds
  let lastFrame = null;
  let isMuted = true;
  let audioCtx = null;
  let osc = null;
  let gainNode = null;

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function startAudio() {
    if (isMuted) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        gainNode = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = 110;
        filter.type = 'lowpass';
        filter.frequency.value = 420;
        gainNode.gain.value = 0.03;
        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.start();
      } else if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      if (gainNode) gainNode.gain.setTargetAtTime(0.03, audioCtx.currentTime, 0.15);
    } catch (_) { /* ignore Web Audio errors */ }
  }

  function silenceAudio() {
    if (gainNode && audioCtx) {
      gainNode.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.1);
    }
  }

  function drawCover(img, w, h, zoom, panX, panY) {
    if (!img || !img.complete || !img.naturalWidth) {
      ctx.fillStyle = '#0e1117';
      ctx.fillRect(0, 0, w, h);
      return;
    }
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(w / iw, h / ih) * zoom;
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (w - dw) / 2 + panX;
    const dy = (h - dh) / 2 + panY;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function renderFrame() {
    const w = canvas.width;
    const h = canvas.height;
    const sceneLen = TOTAL_SECONDS / SCENES.length;
    const sceneIdx = Math.min(SCENES.length - 1, Math.floor(currentTime / sceneLen));
    const localT = (currentTime % sceneLen) / sceneLen;
    const scene = SCENES[sceneIdx];

    ctx.clearRect(0, 0, w, h);

    // Subtle Ken Burns motion
    const zoom = 1.05 + localT * 0.11;
    const panX = (sceneIdx % 2 === 0 ? -1 : 1) * (localT - 0.5) * 32;
    drawCover(loadedImgs[sceneIdx], w, h, zoom, panX, 0);

    // Crossfade between scenes
    if (localT > 0.86 && sceneIdx < SCENES.length - 1) {
      const alpha = (localT - 0.86) / 0.14;
      ctx.save();
      ctx.globalAlpha = alpha;
      drawCover(loadedImgs[sceneIdx + 1], w, h, 1.05, 0, 0);
      ctx.restore();
    }

    // Cinematic dark vignette gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(5, 6, 9, 0.55)');
    grad.addColorStop(0.5, 'rgba(5, 6, 9, 0.12)');
    grad.addColorStop(1, 'rgba(5, 6, 9, 0.84)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle film letterbox lines
    ctx.fillStyle = 'rgba(217, 43, 43, 0.92)';
    ctx.fillRect(28, 22, 10, 10);

    // Top-left archival recording badge
    ctx.font = '600 13px "Barlow Condensed", sans-serif';
    ctx.fillStyle = 'rgba(245, 243, 238, 0.9)';
    ctx.fillText(`REC · ${scene.tag}`, 46, 32);

    // Scene headline bottom-left
    ctx.font = '700 28px "Barlow Condensed", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(scene.title, 28, h - 54);

    // Dynamic telemetry readout bottom-right
    const wobble = Math.sin(currentTime * 3.1) * 6;
    const liveSpeed = Math.round(scene.speed + wobble);
    const liveRpm = Math.round(scene.rpm + wobble * 45);
    ctx.textAlign = 'right';
    ctx.font = '600 12px "Barlow Condensed", sans-serif';
    ctx.fillStyle = '#C8A96B';
    ctx.fillText('HIZ / DEVİR / VİTES', w - 28, h - 78);
    ctx.font = '700 26px "Barlow Condensed", sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(`${liveSpeed} KM/S  ·  ${liveRpm} D/D  ·  V${scene.gear}`, w - 28, h - 52);
    ctx.textAlign = 'left';

    // Modulate audio pitch gently if unmuted
    if (isPlaying && !isMuted && osc && audioCtx) {
      osc.frequency.setTargetAtTime(95 + (liveRpm / 9000) * 185, audioCtx.currentTime, 0.12);
    }

    // Update UI controls
    const pct = (currentTime / TOTAL_SECONDS) * 100;
    if (scrubFill) scrubFill.style.width = `${pct}%`;
    if (timeLabel) timeLabel.textContent = `${formatTime(currentTime)} / ${formatTime(TOTAL_SECONDS)}`;
  }

  function loop(ts) {
    if (!isPlaying) return;
    if (lastFrame === null) lastFrame = ts;
    const dt = (ts - lastFrame) / 1000;
    lastFrame = ts;
    currentTime += dt;

    if (currentTime >= TOTAL_SECONDS) {
      currentTime = 0; // loop seamlessly
    }
    renderFrame();
    requestAnimationFrame(loop);
  }

  function setPlaying(state) {
    isPlaying = state;
    if (centerPlayBtn) centerPlayBtn.classList.toggle('hidden', state);
    if (playToggleBtn) playToggleBtn.innerHTML = state ? '<i class="bi bi-pause-fill"></i>' : '<i class="bi bi-play-fill"></i>';
    if (state) {
      lastFrame = null;
      startAudio();
      requestAnimationFrame(loop);
    } else {
      silenceAudio();
    }
  }

  if (centerPlayBtn) centerPlayBtn.addEventListener('click', () => setPlaying(!isPlaying));
  if (playToggleBtn) playToggleBtn.addEventListener('click', () => setPlaying(!isPlaying));
  canvas.addEventListener('click', () => setPlaying(!isPlaying));

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      currentTime = 0;
      renderFrame();
      if (!isPlaying) setPlaying(true);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      muteBtn.innerHTML = isMuted ? '<i class="bi bi-volume-mute-fill"></i>' : '<i class="bi bi-volume-up-fill"></i>';
      if (isMuted) silenceAudio();
      else if (isPlaying) startAudio();
    });
  }

  if (scrubTrack) {
    scrubTrack.addEventListener('click', (e) => {
      const rect = scrubTrack.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      currentTime = ratio * TOTAL_SECONDS;
      renderFrame();
    });
  }

  // Paint initial poster frame once first image loads
  loadedImgs[0].addEventListener('load', renderFrame);
  renderFrame();
})();
