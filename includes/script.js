// ======================
// Period Tracker Script
// ======================
function calculate() {
  const age = parseInt(document.getElementById("age").value);
  const status = document.getElementById("status").value;
  const startDate = document.getElementById("periodStart").value;
  const resultBox = document.getElementById("result");
  const calendarContainer = document.getElementById("calendarContainer");

  if (!age || !status || !startDate) {
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = "<b>Please fill all fields.</b>";
    calendarContainer.classList.add("hidden");
    return;
  }

  const periodStart = new Date(startDate);
  let periodDuration = age >= 31 ? 4 : 5;
  const periodEnd = new Date(periodStart);
  periodEnd.setDate(periodEnd.getDate() + periodDuration - 1);

  let fertileStart, fertileEnd, ovulationDay;
  if (status === "married") {
    fertileStart = new Date(periodStart);
    fertileStart.setDate(fertileStart.getDate() + 10);
    fertileEnd = new Date(periodStart);
    fertileEnd.setDate(fertileEnd.getDate() + 17);
    ovulationDay = new Date(periodStart);
    ovulationDay.setDate(periodStart.getDate() + 14);
  }

  let output = `<b>Your period will end on:</b> ${periodEnd.toDateString()}`;
  if (status === "married") {
    output += `<br><br><b>Fertile window:</b> ${fertileStart.toDateString()} – ${fertileEnd.toDateString()}<br>`;
    output += `<b>Ovulation day:</b> ${ovulationDay.toDateString()}`;
  }

  resultBox.classList.remove("hidden");
  resultBox.innerHTML = output;

  generateCalendar(
    periodStart,
    periodEnd,
    fertileStart,
    fertileEnd,
    ovulationDay
  );
}

function generateCalendar(
  periodStart,
  periodEnd,
  fertileStart,
  fertileEnd,
  ovulationDay
) {
  const container = document.getElementById("calendarContainer");
  container.classList.remove("hidden");

  const year = periodStart.getFullYear();
  const month = periodStart.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  let calendarHTML = `<h3 class='text-xl font-semibold text-center mb-4 text-pink-700'>${firstDay.toLocaleString(
    "default",
    { month: "long" }
  )} ${year}</h3>`;
  calendarHTML += `<table class='calendar-table'><tr>
        <th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th>
        <th>Thu</th><th>Fri</th><th>Sat</th>
      </tr><tr>`;

  for (let i = 0; i < firstDay.getDay(); i++) {
    calendarHTML += "<td></td>";
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const current = new Date(year, month, day);
    let cellClass = "";

    if (current >= periodStart && current <= periodEnd) cellClass = "period";
    else if (fertileStart && current >= fertileStart && current <= fertileEnd)
      cellClass = "fertile";
    if (ovulationDay && current.toDateString() === ovulationDay.toDateString())
      cellClass = "ovulation";

    calendarHTML += `<td class='${cellClass}'>${day}</td>`;

    if (current.getDay() === 6 && day !== daysInMonth) {
      calendarHTML += "</tr><tr>";
    }
  }

  calendarHTML += "</tr></table>";
  container.innerHTML = calendarHTML;
}

// ======================
// Testimonial Slider
// ======================
const slider = document.getElementById("testimonialSlider");
if (slider) {
  let scrollAmount = 0;

  function autoSlide() {
    const cardWidth = slider.children[0].offsetWidth + 24; // card + gap
    scrollAmount += cardWidth;
    if (scrollAmount >= slider.scrollWidth - slider.offsetWidth) {
      scrollAmount = 0;
    }
    slider.style.transform = `translateX(-${scrollAmount}px)`;
  }

  let sliderTimer = setInterval(autoSlide, 2500);

  slider.addEventListener("mouseenter", () => clearInterval(sliderTimer));
  slider.addEventListener(
    "mouseleave",
    () => (sliderTimer = setInterval(autoSlide, 2500))
  );
}

// ======================
// Navbar Scroll & Mobile Menu
// ======================
const menuBtn = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 80;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("text-pink-600", "font-bold");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("text-pink-600", "font-bold");
    }
  });
});
