// Interactive phone mockup: aspect ratio buttons + swap
(function () {
  const compare = document.getElementById("compare");
  const ratioBtns = document.querySelectorAll(".ratio-btn");
  const swapBtn = document.getElementById("swap");

  ratioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      ratioBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      compare.dataset.ratio = btn.dataset.ratio;
    });
  });

  let rotation = 0;
  swapBtn.addEventListener("click", () => {
    const [left, right] = compare.querySelectorAll(".pane");
    const leftImg = left.querySelector("svg");
    const rightImg = right.querySelector("svg");
    left.replaceChild(rightImg.cloneNode(true), leftImg);
    right.replaceChild(leftImg.cloneNode(true), rightImg);
    rotation += 180;
    swapBtn.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
  });
})();

// Contact form via Web3Forms
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  function show(type, text) {
    status.className = "form-status " + type;
    status.textContent = text;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    data.subject = `[Before & After] ${data.topic} from ${data.name}`;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    status.className = "form-status";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        show("success", "Thanks! Your message has been sent. We'll get back to you soon.");
        form.reset();
      } else {
        show("error", json.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      show("error", "Network error. Please check your connection and try again.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message";
    }
  });
})();

document.getElementById("year").textContent = new Date().getFullYear();
