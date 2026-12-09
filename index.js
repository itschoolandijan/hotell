
const EXCHANGE_RATE = 12500; // Namunaviy kurs: 1 USD
let currency = "UZS";

const rooms = [
  {
    id: "standard", name: "Standard xona", price: 750000,
    capacity: 2, count: 60, type: "oddiy",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900",
    description: "Ikki kishilik qulay xona. Shinam yotoq, televizor, konditsioner va alohida hammom."
  },
  {
    id: "deluxe", name: "Deluxe xona", price: 1100000,
    capacity: 2, count: 20, type: "oddiy",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=900",
    description: "Zamonaviy dizayn, keng yotoq, chiroyli interyer va qo‘shimcha qulayliklar."
  },
  {
    id: "family", name: "Family xona", price: 1500000,
    capacity: 4, count: 25, type: "oddiy",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900",
    description: "Oila bilan dam olish uchun keng xona. To‘rt kishigacha joylashish mumkin."
  },
  {
    id: "presidential", name: "Presidential xona", price: 2500000,
    capacity: 4, count: 15, type: "oddiy",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description: "Keng xona, alohida mehmonxona hududi va premium xizmatlar."
  }
];

const luxuryRooms = [
  {
    id: "royal", name: "Royal Luxury", price: 3000000,
    capacity: 2, count: 5,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
    description: "Royal uslubidagi hashamatli xona. Premium interyer va maxsus xizmat."
  },
  {
    id: "diamond", name: "Diamond Suite", price: 3500000,
    capacity: 3, count: 5,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    description: "Zamonaviy va hashamatli dizayn, keng dam olish hududi."
  },
  {
    id: "royal-presidential", name: "Royal Presidential", price: 6000000,
    capacity: 6, count: 2,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    description: "Eng yuqori darajadagi hashamatli xona. Katta maydon va eksklyuziv qulayliklar."
  }
];

const allRooms = [...rooms, ...luxuryRooms];

const roomGrid = document.getElementById("roomGrid");
const luxuryGrid = document.getElementById("luxuryGrid");
const roomSelect = document.getElementById("roomSelect");
const currencyBtn = document.getElementById("currencyBtn");
const themeBtn = document.getElementById("themeBtn");
const toast = document.getElementById("toast");
const modal = document.getElementById("roomModal");

function formatPrice(price) {
  if (currency === "USD") {
    return "$" + (price / EXCHANGE_RATE).toLocaleString("en-US", {
      maximumFractionDigits: 0
    });
  }

  return price.toLocaleString("uz-UZ") + " so‘m";
}

function formatBothPrices(price) {
  const uzs = price.toLocaleString("uz-UZ") + " so‘m";
  const usd = "$" + (price / EXCHANGE_RATE).toLocaleString("en-US", {
    maximumFractionDigits: 0
  });

  return currency === "UZS"
    ? `${uzs} / ${usd}`
    : `${usd} / ${uzs}`;
}

function roomCard(room) {
  return `
    <article class="room-card">
      <img
        src="${room.image}"
        alt="${room.name}"
        loading="lazy"
        onerror="this.onerror=null;this.src='https://placehold.co/900x600/24352c/ffffff?text=META+HOTEL'"
      >
      <div class="room-info">
        <h3>${room.name}</h3>
        <p>${room.description}</p>
        <div class="room-meta">
          <span><i class="fa-solid fa-users"></i> ${room.capacity} kishilik</span>
          <span><i class="fa-solid fa-door-open"></i> ${room.count} ta</span>
        </div>
        <div class="room-price">
          ${formatBothPrices(room.price)}
          <small>1 kecha uchun</small>
        </div>
        <div class="card-actions">
          <button onclick="showRoom('${room.id}')">Batafsil</button>
          <button onclick="chooseRoom('${room.id}')">Bron qilish</button>
        </div>
      </div>
    </article>
  `;
}

function renderRooms() {
  roomGrid.innerHTML = rooms.map(roomCard).join("");
  luxuryGrid.innerHTML = luxuryRooms.map(roomCard).join("");
}

function fillRoomSelect() {
  roomSelect.innerHTML = allRooms.map(room =>
    `<option value="${room.id}">${room.name} — ${formatBothPrices(room.price)}</option>`
  ).join("");
}

function showRoom(id) {
  const room = allRooms.find(item => item.id === id);
  if (!room) return;

  document.getElementById("modalImage").src = room.image;
  document.getElementById("modalTitle").textContent = room.name;
  document.getElementById("modalDescription").textContent = room.description;
  document.getElementById("modalCapacity").textContent =
    `${room.capacity} kishilik • ${room.count} ta xona mavjud (demo ma’lumot)`;
  document.getElementById("modalPrice").textContent =
    `${formatBothPrices(room.price)} / kecha`;

  document.getElementById("modalBook").onclick = () => {
    roomSelect.value = room.id;
    closeModal();
    updatePrice();
  };

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function chooseRoom(id) {
  roomSelect.value = id;
  updatePrice();
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  showToast("Xona tanlandi. Endi sanalarni kiriting.");
}

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Valyutani almashtirish
currencyBtn.addEventListener("click", () => {
  currency = currency === "UZS" ? "USD" : "UZS";
  currencyBtn.textContent = currency === "UZS" ? "UZS / USD" : "USD / UZS";

  renderRooms();
  fillRoomSelect();
  updatePrice();

  showToast(currency === "UZS"
    ? "Narxlar so‘mda ko‘rsatilmoqda"
    : "Narxlar dollarda ko‘rsatilmoqda");
});

// Tungi va kunduzgi rejim
const savedTheme = localStorage.getItem("metaHotelTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

function updateThemeIcon() {
  themeBtn.innerHTML = document.body.classList.contains("dark")
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}

updateThemeIcon();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const theme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  localStorage.setItem("metaHotelTheme", theme);
  updateThemeIcon();
});

// Mobil menyu
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.innerHTML = nav.classList.contains("open")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// Bron narxini hisoblash
const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");
const guestCount = document.getElementById("guestCount");
const pricePreview = document.getElementById("pricePreview");

function getNights() {
  if (!checkin.value || !checkout.value) return 0;

  const start = new Date(checkin.value + "T12:00:00");
  const end = new Date(checkout.value + "T12:00:00");

  return Math.round((end - start) / 86400000);
}

function updatePrice() {
  const room = allRooms.find(item => item.id === roomSelect.value);
  const nights = getNights();

  if (!room || nights <= 0) {
    pricePreview.textContent = "Taxminiy narx: sanalarni tanlang";
    return;
  }

  const total = room.price * nights;
  pricePreview.textContent =
    `${nights} kecha uchun: ${formatBothPrices(total)}`;
}

[roomSelect, checkin, checkout].forEach(element => {
  element.addEventListener("change", updatePrice);
});

guestCount.addEventListener("change", () => {
  const room = allRooms.find(item => item.id === roomSelect.value);

  if (room && Number(guestCount.value) > room.capacity) {
    showToast(`Bu xona ko‘pi bilan ${room.capacity} kishiga mo‘ljallangan.`);
  }
});

// Sana cheklovlari
function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const today = localDateString(new Date());
checkin.min = today;
checkout.min = today;

checkin.addEventListener("change", () => {
  checkout.min = checkin.value || today;

  if (checkout.value && checkout.value <= checkin.value) {
    checkout.value = "";
  }

  updatePrice();
});

// Bron formasini yuborish
document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const phone = document.getElementById("guestPhone").value.trim();
  const room = allRooms.find(item => item.id === roomSelect.value);
  const guests = Number(guestCount.value);
  const nights = getNights();

  if (!name || !phone || !room) {
    showToast("Iltimos, barcha maydonlarni to‘ldiring.");
    return;
  }

  if (nights <= 0) {
    showToast("Ketish sanasi kelish sanasidan keyin bo‘lishi kerak.");
    return;
  }

  if (guests > room.capacity) {
    showToast(`Bu xona ko‘pi bilan ${room.capacity} kishiga mo‘ljallangan.`);
    return;
  }

  const total = room.price * nights;

  const booking = {
    name,
    phone,
    room: room.name,
    guests,
    checkin: checkin.value,
    checkout: checkout.value,
    nights,
    totalUZS: total,
    createdAt: new Date().toISOString()
  };

  try {
    const oldBookings = JSON.parse(
      localStorage.getItem("metaHotelBookings") || "[]"
    );

    oldBookings.push(booking);
    localStorage.setItem("metaHotelBookings", JSON.stringify(oldBookings));

    showToast("Demo bron so‘rovi muvaffaqiyatli saqlandi!");
    event.target.reset();
    checkout.min = today;
    pricePreview.textContent = "Taxminiy narx: sanalarni tanlang";
  } catch (error) {
    showToast("Brauzerda saqlash imkoni bo‘lmadi.");
  }
});

// Yuqoriga qaytish tugmasi
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 400);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Rasmlar yuklanmasa zaxira rasm
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    if (!img.dataset.fallback) {
      img.dataset.fallback = "true";
      img.src = "https://placehold.co/900x600/24352c/ffffff?text=META+HOTEL";
    }
  });
});

// Dastlabki yuklash
renderRooms();
fillRoomSelect();
updatePrice();
