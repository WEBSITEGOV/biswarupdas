// Starts the music only after the visitor clicks the invitation envelope.
// This is the browser-approved way to start audio with sound.
const audio = document.getElementById('wedding-audio');
const openButton = document.getElementById('open-button');
const musicToggle = document.getElementById('music-toggle');
const musicLabel = document.getElementById('music-label');
const musicStatus = document.getElementById('music-status');

async function startWeddingMusic() {
  try {
    audio.volume = 0.65;
    await audio.play();
    musicToggle.textContent = 'Pause';
    musicLabel.textContent = 'Now playing';
    musicStatus.textContent = '♫ Music is playing';
  } catch (error) {
    musicLabel.textContent = 'Press Play to start music';
    musicStatus.textContent = 'Music could not start. Please press Play below.';
  }
}

openButton.addEventListener('click', startWeddingMusic);

musicToggle.addEventListener('click', async () => {
  if (audio.paused) {
    await startWeddingMusic();
  } else {
    audio.pause();
    musicToggle.textContent = 'Play';
    musicLabel.textContent = 'Paused';
    musicStatus.textContent = 'Music paused';
  }
});

audio.addEventListener('ended', () => {
  musicToggle.textContent = 'Play';
});
