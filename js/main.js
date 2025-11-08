
(() => {
  const v = document.getElementById('trailer');
  const playBtn = document.getElementById('playBtn');
  const muteBtn = document.getElementById('muteBtn');
  const loopBtn = document.getElementById('loopBtn');

  if (v) {
    playBtn?.addEventListener('click', () => {
      if (v.paused) v.play(); else v.pause();
    });
    muteBtn?.addEventListener('click', () => {
      v.muted = !v.muted;
      muteBtn.textContent = v.muted ? 'Unmute' : 'Mute';
    });
    loopBtn?.addEventListener('click', () => {
      v.loop = !v.loop;
      loopBtn.textContent = v.loop ? 'Loop: On' : 'Toggle Loop';
    });
  }
})();
