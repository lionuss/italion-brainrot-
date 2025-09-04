// Update phone time every minute
function updatePhoneTime() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  const el = document.getElementById('phone-time');
  if (el) el.textContent = `${h}:${m}`;
}
updatePhoneTime();
setInterval(updatePhoneTime, 60000);

// Get icon and modal elements
const bombardilo = document.getElementById('bombardilo');
const bombombini = document.getElementById('bombombini');
const tripiTropi = document.getElementById('frame3');
const hotPotspot = document.getElementById('frame4');
const liriliLarila = document.getElementById('frame5');
const tralalelo = document.getElementById('frame6');
const modal = document.getElementById('videoModal');
const closeBtn = document.querySelector('.close');
const video = document.getElementById('brainrotVideo');
const videoSource = document.getElementById('videoSource');

function showVideo(src) {
  videoSource.src = src;
  video.load();
  modal.classList.add('show');
  video.currentTime = 0;
  video.play();
}

if (bombardilo) bombardilo.addEventListener('click', () => showVideo('bombardilo.mp4'));
if (bombombini) bombombini.addEventListener('click', () => showVideo('bombombini.mp4'));
if (tripiTropi) tripiTropi.addEventListener('click', () => showVideo('trippi_troppi.mp4'));
if (hotPotspot) hotPotspot.addEventListener('click', () => showVideo('hot_potspot.mp4'));
if (liriliLarila) liriliLarila.addEventListener('click', () => showVideo('lirili_larila.mp4'));
if (tralalelo) tralalelo.addEventListener('click', () => showVideo('tralalelo_tralala.mp4'));

if (closeBtn) closeBtn.addEventListener('click', () => {
  modal.classList.remove('show');
  video.pause();
  video.currentTime = 0;
});

window.onclick = function(event) {
  if (event.target == modal) {
    modal.classList.remove('show');
    video.pause();
    video.currentTime = 0;
  }
};