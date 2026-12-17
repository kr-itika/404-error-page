(() => {
  const video = document.querySelector('.dinosaur-video');
  const fallback = document.querySelector('.dinosaur-fallback');
  if (!video || !fallback) return;
  const showVideo = () => { video.classList.add('is-ready'); fallback.classList.add('is-hidden'); };
  const showFallback = () => { video.classList.remove('is-ready'); fallback.classList.remove('is-hidden'); };
  video.addEventListener('loadeddata', showVideo, { once: true });
  video.addEventListener('error', showFallback);
  video.addEventListener('stalled', () => { if (video.readyState < 2) showFallback(); });
  const playAttempt = video.play();
  if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(showFallback);
})();