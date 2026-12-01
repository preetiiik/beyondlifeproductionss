(function () {
  'use strict';
  var audio = new Audio('assets/audio2.mp3');
  audio.loop = true;
  audio.preload = 'metadata';
  var storageKey = 'beyond-life-music';
  var state = { playing: false, time: 0, savedAt: Date.now() };
  try {
    var saved = JSON.parse(sessionStorage.getItem(storageKey));
    if (saved && typeof saved.playing === 'boolean') state = saved;
  } catch (error) { /* Playback remains available if storage is blocked. */ }
  var wantsPlayback = state.playing;
  function save() {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ playing: wantsPlayback, time: audio.currentTime || 0, savedAt: Date.now() }));
    } catch (error) { /* Playback remains available if storage is blocked. */ }
  }
  function resume() {
    if (!wantsPlayback || !audio.paused) return;
    audio.play().then(update).catch(update);
  }
  audio.addEventListener('loadedmetadata', function () {
    var elapsed = wantsPlayback ? Math.max(0, (Date.now() - (state.savedAt || Date.now())) / 1000) : 0;
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = ((Number(state.time) || 0) + elapsed) % audio.duration;
    if (wantsPlayback) resume();
  }, { once: true });
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-control';
  button.setAttribute('aria-label', 'Play background music');
  button.setAttribute('aria-pressed', 'false');
  button.title = 'Play background music';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 2v13.8a4.5 4.5 0 1 0 2 3.7V7.1c2.7 1.4 4.1 3.2 4.1 5.5 1.4-3.3.5-6-2.5-8C16.2 3.6 15.2 2.8 14 2Z"/></svg><span class="music-control__pause" aria-hidden="true"></span>';
  function update() {
    var playing = !audio.paused;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    button.title = playing ? 'Pause background music' : 'Play background music';
  }
  button.addEventListener('click', function () {
    if (audio.paused) {
      wantsPlayback = true;
      save();
      resume();
    } else {
      wantsPlayback = false;
      audio.pause();
      save();
    }
  });
  audio.addEventListener('play', function () { update(); save(); });
  audio.addEventListener('pause', update);
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(); });
  document.addEventListener('pointerdown', function (event) { if (event.target !== button && !button.contains(event.target)) resume(); }, true);
  document.addEventListener('keydown', resume, true);
  audio.addEventListener('error', function () {
    button.disabled = true;
    button.title = 'Background music is unavailable';
    button.setAttribute('aria-label', button.title);
  });
  document.body.appendChild(button);
})();
