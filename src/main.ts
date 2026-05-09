import "./style.css";

// Countdown Timer
const targetDate: Date = new Date("2026-06-01T00:00:00+06:00"); // Bangladesh Time

function getElement(id: string): HTMLElement {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Element with id "${id}" not found`);
  }

  return element;
}

function updateCountdown(): void {
  const now: Date = new Date();
  const diff: number = targetDate.getTime() - now.getTime();

  const daysEl = getElement("days");
  const hoursEl = getElement("hours");
  const minutesEl = getElement("minutes");
  const secondsEl = getElement("seconds");

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days: number = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours: number = Math.floor(
    (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes: number = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds: number = Math.floor((diff % (1000 * 60)) / 1000);

  daysEl.textContent = days.toString().padStart(2, "0");
  hoursEl.textContent = hours.toString().padStart(2, "0");
  minutesEl.textContent = minutes.toString().padStart(2, "0");
  secondsEl.textContent = seconds.toString().padStart(2, "0");
}

// Update every second
updateCountdown();
setInterval(updateCountdown, 1000);

// Toast notification functionality
const toast = getElement("toast");
const notifyBtn = getElement("notifyBtn");

let toastTimeout: ReturnType<typeof setTimeout>;

function showToast(): void {
  toast.classList.add("show");

  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Store emails in localStorage (demo purpose)
function saveEmailToLocalStorage(email: string): void {
  const storedEmails = localStorage.getItem("gameshopbd_notifications");

  const emails: string[] = storedEmails ? JSON.parse(storedEmails) : [];

  if (!emails.includes(email)) {
    emails.push(email);

    localStorage.setItem("gameshopbd_notifications", JSON.stringify(emails));
  }
}

// Notify button click handler
notifyBtn.addEventListener("click", (): void => {
  // For demo - prompt for email
  // In production, you'd want a proper modal or form
  const email: string | null = prompt(
    "আপনার ইমেইল এড্রেস দিন:",
    "example@email.com",
  );

  if (email && email.includes("@") && email.includes(".")) {
    saveEmailToLocalStorage(email);
    showToast();

    // Optional: Log to console
    console.log("New notification subscriber:", email);
  } else if (email) {
    alert("দয়া করে একটি সঠিক ইমেইল এড্রেস দিন!");
  }
});

// Optional: Track page view for analytics
console.log("gameshop.bd landing page loaded - Coming Soon!");

// Smooth scroll for any anchor links
const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');

anchors.forEach((anchor) => {
  anchor.addEventListener("click", function (e: MouseEvent): void {
    e.preventDefault();

    const href = this.getAttribute("href");

    if (!href) return;

    const target = document.querySelector<HTMLElement>(href);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
