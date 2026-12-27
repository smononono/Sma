const shareButton = document.querySelector("#shareButton");
const toast = document.querySelector("#toast");
const donateButton = document.querySelector("#donateButton");
const donationDialog = document.querySelector("#donationDialog");
const donationForm = document.querySelector("#donationForm");
const dialogClose = document.querySelector("#dialogClose");
const customAmount = document.querySelector("#customAmount");
const amountButtons = document.querySelectorAll("[data-amount]");
const amountStep = document.querySelector("#amountStep");
const paymentStep = document.querySelector("#paymentStep");
const checkoutAmount = document.querySelector("#checkoutAmount");
const backToAmount = document.querySelector("#backToAmount");
const paymentTitle = document.querySelector("#paymentTitle");
const copyAccount = document.querySelector("#copyAccount");
const paymentDestination = document.querySelector("#paymentDestination");
const fundraisingProgress = document.querySelector("#fundraisingProgress");
const progressRing = document.querySelector("#progressRing");
const raisedAmount = document.querySelector("#raisedAmount");
const goalRaisedAmount = document.querySelector("#goalRaisedAmount");
const websiteUrl = "https://smononono.github.io/Sma/";
const fundraisingGoal = 1000;
const totalRaised = 0;

function formatMoney(amount) {
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function updateFundraisingProgress(raised, goal) {
  const circumference = 2 * Math.PI * 48;
  const progress = Math.min(raised / goal, 1);
  const formattedRaised = formatMoney(raised);

  progressRing.style.strokeDasharray = `${circumference}`;
  progressRing.style.strokeDashoffset = `${circumference * (1 - progress)}`;
  fundraisingProgress.setAttribute("aria-valuemax", `${goal}`);
  fundraisingProgress.setAttribute("aria-valuenow", `${Math.min(raised, goal)}`);
  fundraisingProgress.setAttribute(
    "aria-valuetext",
    `${formattedRaised} raised of ${formatMoney(goal)} USD`,
  );
  raisedAmount.textContent = formattedRaised;
  goalRaisedAmount.textContent = formattedRaised;
}

updateFundraisingProgress(totalRaised, fundraisingGoal);

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "Support Mr Neko",
    text: "Follow Mr Neko's Kick streams and YouTube creator journey.",
    url: websiteUrl,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      showToast("Thanks for sharing!");
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast("Sharing is unavailable");
      }
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(websiteUrl);
    showToast("Link copied");
  } catch {
    showToast("Copy this page's link to share");
  }
});

donateButton.addEventListener("click", () => {
  amountStep.hidden = false;
  paymentStep.hidden = true;
  donationDialog.setAttribute("aria-labelledby", "amountTitle");
  donationDialog.showModal();
});

dialogClose.addEventListener("click", () => {
  donationDialog.close();
});

backToAmount.addEventListener("click", () => {
  paymentStep.hidden = true;
  amountStep.hidden = false;
  donationDialog.setAttribute("aria-labelledby", "amountTitle");
  customAmount.focus();
});

donationDialog.addEventListener("click", (event) => {
  if (event.target === donationDialog) {
    donationDialog.close();
  }
});

amountButtons.forEach((button) => {
  button.addEventListener("click", () => {
    amountButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    customAmount.value = button.dataset.amount;
  });
});

customAmount.addEventListener("input", () => {
  amountButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.amount === customAmount.value);
  });
});

donationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Math.round(Number(customAmount.value) * 100) / 100;

  if (!Number.isFinite(amount) || amount < 1 || amount > 1000) {
    showToast("Enter an amount between $1 and $1,000");
    return;
  }

  checkoutAmount.textContent = formatMoney(amount);
  amountStep.hidden = true;
  paymentStep.hidden = false;
  donationDialog.setAttribute("aria-labelledby", "paymentTitle");
  paymentTitle.focus();
});

copyAccount.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(paymentDestination.dataset.value);
    showToast("UPI number copied");
  } catch {
    showToast("Copy unavailable. Select the UPI number and copy it.");
  }
});

