for (const screen of document.querySelectorAll('.film-screen')) {
  const video = screen.querySelector('video');
  const playButton = screen.querySelector('.film-play');

  video.controls = false;
  playButton.hidden = false;

  playButton.addEventListener('click', () => {
    const shouldMoveFocus = document.activeElement === playButton;
    video.controls = true;
    playButton.hidden = true;
    if (shouldMoveFocus) video.focus();
    video.play().catch(() => {
      // Native controls stay available if playback cannot start.
    });
  });
}
