// ================================
// KONFIGURASI MUDAH DIEDIT
// ================================
const weddingDate = new Date("March 14, 2027 08:00:00").getTime();

// Opening
const cover = document.getElementById("cover");
const mainContent = document.getElementById("mainContent");
const openInvitation = document.getElementById("openInvitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

openInvitation.addEventListener("click", async () => {
  cover.style.display = "none";
  mainContent.classList.remove("is-locked");
  document.body.classList.remove("no-scroll");
  window.scrollTo({top: 0, behavior: "smooth"});
  try {
    await music.play();
    musicToggle.textContent = "❚❚";
  } catch {
    musicToggle.textContent = "♫";
  }
});

// Musik
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); musicToggle.textContent = "❚❚"; }
    catch { showToast("assets/music/wedding.mp3"); }
  } else {
    music.pause();
    musicToggle.textContent = "♫";
  }
});

// Countdown
function updateCountdown(){
  const now = Date.now();
  let distance = weddingDate - now;
  if(distance < 0) distance = 0;

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2,"0");
  document.getElementById("hours").textContent = String(hours).padStart(2,"0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2,"0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden","false");
  });
});
function closeLightbox(){
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeLightbox(); });

// Copy rekening
document.getElementById("copyAccount").addEventListener("click", async () => {
  const number = document.getElementById("accountNumber").textContent.trim();
  try {
    await navigator.clipboard.writeText(number);
    showToast("Nomor rekening berhasil disalin.");
  } catch {
    showToast("Gagal menyalin. Silakan salin secara manual.");
  }
});

// RSVP lokal — tersimpan di browser
const rsvpForm = document.getElementById("rsvpForm");
const wishes = document.getElementById("wishes");

function getWishes(){
  return JSON.parse(localStorage.getItem("weddingWishes") || "[]");
}
function renderWishes(){
  wishes.innerHTML = "";
  getWishes().slice().reverse().forEach(item => {
    const card = document.createElement("article");
    card.className = "wish";
    card.innerHTML = `<strong>${escapeHTML(item.name)}</strong>
      <small>${escapeHTML(item.attendance)} • ${escapeHTML(item.count)} tamu</small>
      <p>${escapeHTML(item.message)}</p>`;
    wishes.appendChild(card);
  });
}
function escapeHTML(str){
  return String(str).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[char]));
}
rsvpForm.addEventListener("submit", e => {
  e.preventDefault();
  const item = {
    name: document.getElementById("guestName").value.trim(),
    attendance: document.getElementById("attendance").value,
    count: document.getElementById("guestCount").value,
    message: document.getElementById("message").value.trim()
  };
  const list = getWishes();
  list.push(item);
  localStorage.setItem("weddingWishes", JSON.stringify(list));
  renderWishes();
  rsvpForm.reset();
  document.getElementById("guestCount").value = 1;
  showToast("Ucapan berhasil dikirim.");
});
renderWishes();

function showToast(message){
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Efek parallax ringan untuk cover
window.addEventListener("scroll", () => {
  if(window.scrollY < window.innerHeight){
    cover.style.backgroundPosition = `center ${window.scrollY * 0.18}px`;
  }
});
