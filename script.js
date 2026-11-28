// ===== CHANGE THIS to your WhatsApp number (country code, no + or spaces) =====
const WHATSAPP_NUMBER = "923000000000";

const PRICES = { economy: 285000, standard: 345000, vip: 485000 };
const NAMES = { economy: "Economy", standard: "Standard", vip: "VIP 5 Star" };
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const rupees = (n) => "Rs " + n.toLocaleString("en-US");
const waURL = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

$$(".wa-link").forEach(a => a.href = waURL("Assalam o Alaikum, I want information about Umrah packages."));

// Navbar
window.addEventListener("scroll", () => $("#navbar").classList.toggle("scrolled", scrollY > 50));
$("#menuBtn").addEventListener("click", () => {
  const open = $("#navLinks").classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

// Itinerary
const days = [
  ["Departure to Jeddah", "Flight from Pakistan, wear Ihram before the Miqat."],
  ["Arrival and Umrah", "Transfer to Makkah, check in, perform Tawaf and Sa'i."],
  ["Ibadah in Haram", "Prayers and Nafl Tawaf in Masjid al-Haram."],
  ["Makkah Ziyarat", "Jabal al-Noor (Cave Hira) and Jabal Thawr."],
  ["Arafat and Mina", "Visit Jabal Rehmat, Muzdalifah and Mina."],
  ["Ibadah in Haram", "Free day for prayers and Quran recitation."],
  ["Second Umrah (optional)", "Ihram from Masjid Aisha (Taneem)."],
  ["Farewell Tawaf", "Tawaf al-Wida before leaving Makkah."],
  ["Travel to Madinah", "Check in and offer Salam at the Prophet's Mosque ﷺ."],
  ["Masjid an-Nabawi", "Prayers and visit to Riaz-ul-Jannah (permit required)."],
  ["Madinah Ziyarat", "Masjid Quba and Masjid Qiblatain."],
  ["Uhud and Baqi", "Visit Jabal Uhud and Jannat ul Baqi."],
  ["Ibadah in Madinah", "Prayers in Masjid an-Nabawi."],
  ["Free Day", "Shopping for dates and gifts."],
  ["Return Home", "Transfer to the airport and fly back to Pakistan."]
];
$("#timeline").innerHTML = days.map((d, i) =>
  `<li><div><strong>Day ${i + 1}: ${d[0]}</strong>${d[1]}</div></li>`).join("");

// Ziyarat: [name, Arabic, Wikimedia Commons file, description]
// To use your own photo, replace the img src below with e.g. "images/quba.jpg"
const places = [
  ["Masjid Quba", "مَسْجِد قُبَاء", "Quba_Mosque_2013_01.jpg", "The first mosque built in Islam."],
  ["Jabal Uhud", "جَبَل أُحُد", "Mount_Uhud.JPG", "Site of the Battle of Uhud."],
  ["Jannat ul Baqi", "الْبَقِيع", "Al-Baqi_Cemetery_2021.jpg", "Resting place of many family members and Companions of the Prophet ﷺ."],
  ["Masjid Qiblatain", "مَسْجِد الْقِبْلَتَيْن", "Masjid_al-Qiblatain.jpg", "Associated with the change of Qibla to the Kaaba."],
  ["Cave Hira", "غَار حِرَاء", "Cave_Hira.jpg", "Where the first revelation came."],
  ["Jabal Rehmat", "جَبَل الرَّحْمَة", "Jabal-e-Rehmat_(Mount_Arafat).jpg", "The Mount of Mercy in Arafat."]
];
const commons = "https://commons.wikimedia.org/wiki/";
$("#ziyaratGrid").innerHTML = places.map(([name, ar, file, text]) => `
  <article class="card tilt">
    <div class="ph"><span>${ar}</span>
      <img src="${commons}Special:FilePath/${encodeURIComponent(file)}?width=800" alt="${name}" loading="lazy" onerror="this.remove()">
    </div>
    <div class="card-body"><h3>${name}</h3><p>${text}</p></div>
  </article>`).join("");
$("#credits").innerHTML = places.map(([name, , file]) =>
  `<a href="${commons}File:${encodeURIComponent(file)}" target="_blank" rel="noopener">${name}</a>`).join("");

// Package filter
$$(".filters button").forEach(btn => btn.addEventListener("click", () => {
  $(".filters .active").classList.remove("active");
  btn.classList.add("active");
  $$(".package").forEach(card => {
    card.classList.toggle("hide", btn.dataset.filter !== "all" && card.dataset.type !== btn.dataset.filter);
    card.classList.add("visible");
  });
}));

// Calculator
const persons = () => Math.min(50, Math.max(1, parseInt($("#calcPersons").value, 10) || 1));
const updateTotal = () => $("#calcTotal").textContent = rupees(PRICES[$("#calcPackage").value] * persons());
$("#calcPackage").addEventListener("change", updateTotal);
$("#calcPersons").addEventListener("input", updateTotal);
$("#calcPersons").addEventListener("change", () => $("#calcPersons").value = persons());

function goToBooking(pkg, count) {
  $("#formPackage").value = pkg;
  if (count) $("#formPersons").value = count;
  $("#booking").scrollIntoView({ behavior: "smooth" });
}
$("#calcBook").addEventListener("click", () => goToBooking($("#calcPackage").value, persons()));
$$(".book-btn").forEach(b => b.addEventListener("click", () => goToBooking(b.dataset.package)));

// Booking form
const now = new Date();
$("#travelDate").min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().split("T")[0];

$("#bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  // Passport number is left out of the link for privacy
  $("#sendWa").href = waURL(
    `New Umrah Booking\nName: ${d.name}\nWhatsApp: ${d.whatsapp}\nPackage: ${NAMES[d.package]}\n` +
    `Date: ${d.date}\nPersons: ${d.persons}\nTotal: ${rupees(PRICES[d.package] * d.persons)}`);
  $("#successModal").classList.add("show");
  e.target.reset();
});

// Popups
const closeAll = () => $$(".modal").forEach(m => m.classList.remove("show"));
$("#closeModal").addEventListener("click", closeAll);
$("#lightbox").addEventListener("click", closeAll);
document.addEventListener("keydown", e => e.key === "Escape" && closeAll());
$$(".gallery img").forEach(img => img.addEventListener("click", () => {
  $("#lightboxImg").src = img.src;
  $("#lightboxImg").alt = img.alt;
  $("#lightbox").classList.add("show");
}));

// 3D tilt on mouse move
if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  $$(".tilt").forEach(card => {
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-8px)`;
    });
    card.addEventListener("mouseleave", () => card.style.transform = "");
  });
}

// Reveal on scroll
const observer = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); }
}), { threshold: 0.1 });
$$(".card, .timeline li, .title").forEach(el => { el.classList.add("reveal"); observer.observe(el); });

// Number counter
$$("[data-count]").forEach(el => {
  const end = +el.dataset.count;
  let start;
  requestAnimationFrame(function step(t) {
    start ??= t;
    const p = Math.min((t - start) / 1800, 1);
    el.textContent = Math.floor(p * end);
    if (p < 1) requestAnimationFrame(step);
  });
});
