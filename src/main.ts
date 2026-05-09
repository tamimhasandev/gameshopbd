import "./style.css";

// Countdown Timer
const targetDate = new Date("2026-06-01T00:00:00+06:00"); // Bangladesh Time

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days
    .toString()
    .padStart(2, "0");
  document.getElementById("hours").textContent = hours
    .toString()
    .padStart(2, "0");
  document.getElementById("minutes").textContent = minutes
    .toString()
    .padStart(2, "0");
  document.getElementById("seconds").textContent = seconds
    .toString()
    .padStart(2, "0");
}

// Update every second
updateCountdown();
setInterval(updateCountdown, 1000);

// Toast notification functionality
const toast = document.getElementById("toast");
const notifyBtn = document.getElementById("notifyBtn");

let toastTimeout;

function showToast() {
  toast.classList.add("show");

  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Store emails in localStorage (demo purpose)
function saveEmailToLocalStorage(email) {
  let emails = JSON.parse(
    localStorage.getItem("gameshopbd_notifications") || "[]",
  );
  if (!emails.includes(email)) {
    emails.push(email);
    localStorage.setItem("gameshopbd_notifications", JSON.stringify(emails));
  }
}

// Notify button click handler
notifyBtn.addEventListener("click", () => {
  // For demo - prompt for email
  // In production, you'd want a proper modal or form
  const email = prompt("আপনার ইমেইল এড্রেস দিন:", "example@email.com");

  if (email && email.includes("@") && email.includes(".")) {
    saveEmailToLocalStorage(email);
    showToast();

    // Optional: Log to console
    console.log("New notification subscriber:", email);
  } else if (email) {
    alert("দয়া করে একটি সঠিক ইমেইল এড্রেস দিন!");
  }
});

// Optional: Track page view for analytics (you can add Google Analytics later)
console.log("gameshop.bd landing page loaded - Coming Soon!");

// Smooth scroll for any anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
