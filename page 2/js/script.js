// Enhanced JavaScript with animations using your images
document.addEventListener("DOMContentLoaded", function () {
  // Configuration with your images
  const CONFIG = {
    duration: 30 * 60 * 1000, // 30 minutes
    images: [
      "/images/watch2.png",
      "/images/case.png",
      "/images/macbook.png",
      "/images/ps.png",
      "/images/iphoneMini.png",
      "/images/monitor.png",
      "/images/tablet.png",
      "/images/watch.png",
      "/images/iphone12.png",
      "/images/airpods.png",
    ],
    finalPrize: "/images/iphone12.png",
  };

  // State management
  const state = {
    selectedColor: "",
    selectedStorage: "",
    countdownInterval: null,
    animationIntervals: [],
  };

  // DOM Elements
  const elements = {
    showTime: document.getElementById("showTime"),
    activateCodeBtn: document.getElementById("activateCodeBtn"),
    showOnClick: document.getElementById("showOnClick"),
    customerInfo: document.getElementById("customerInfo"),
    alsoSection: document.getElementById("Also"),
    drawSection: document.getElementById("drawSection"),
    drawImage: document.getElementById("drawImage"),
    adImage: document.getElementById("adImage"),
    finalResult: document.getElementById("finalResult"),
    confirmationModal: document.getElementById("confirmationModal"),
    cancelOrderBtn: document.getElementById("cancelOrderBtn"),
    confirmOrderBtn: document.getElementById("confirmOrderBtn"),
  };

  // Initialize the page
  function init() {
    startCountdown();
    setupEventListeners();
    addScrollAnimations();
  }

  // Countdown timer with animation
  function startCountdown() {
    const endTime = Date.now() + CONFIG.duration;

    function updateCountdown() {
      const remaining = endTime - Date.now();

      if (remaining <= 0) {
        clearInterval(state.countdownInterval);
        elements.showTime.innerHTML = `<span class="popup">⏰ Time is over! Deal window ended.</span>`;
        elements.activateCodeBtn.disabled = true;
        elements.activateCodeBtn.classList.remove("pulse");
        elements.activateCodeBtn.style.opacity = "0.6";
        return;
      }

      const totalSeconds = Math.floor(remaining / 1000);
      const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
      const seconds = String(totalSeconds % 60).padStart(2, "0");

      // Add animation to countdown numbers
      if (elements.showTime.textContent !== `${minutes}:${seconds}`) {
        elements.showTime.classList.add("countdown-change");
        setTimeout(() => {
          elements.showTime.textContent = `${minutes}:${seconds}`;
          elements.showTime.classList.remove("countdown-change");
        }, 100);
      }
    }

    updateCountdown();
    state.countdownInterval = setInterval(updateCountdown, 500);
  }

  // Add scroll animations to elements
  function addScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
        }
      });
    }, observerOptions);

    // Observe comment items for scroll animations
    document.querySelectorAll(".comment-item").forEach((item) => {
      observer.observe(item);
    });
  }

  // Event listeners setup
  function setupEventListeners() {
    elements.activateCodeBtn.addEventListener("click", startPrizeReveal);
    elements.cancelOrderBtn.addEventListener("click", closeModal);
    elements.confirmOrderBtn.addEventListener("click", confirmOrder);

    // Add hover effects to buttons
    const buttons = document.querySelectorAll("button");
    buttons.forEach((button) => {
      button.addEventListener("mouseenter", function () {
        this.style.transform = "translateY(-2px)";
        this.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.2)";
      });

      button.addEventListener("mouseleave", function () {
        this.style.transform = "translateY(0)";
        this.style.boxShadow = "none";
      });
    });
  }

  // Prize reveal process with enhanced animations
  function startPrizeReveal() {
    // Add click animation to button
    elements.activateCodeBtn.style.transform = "scale(0.95)";
    setTimeout(() => {
      elements.activateCodeBtn.style.transform = "";
    }, 100);

    // Hide customer info and activation button with animation
    hideElements();

    // Show verification text with animation
    elements.showOnClick.classList.remove("d-none");
    elements.showOnClick.style.opacity = "0";
    elements.showOnClick.style.transform = "translateY(10px)";

    setTimeout(() => {
      elements.showOnClick.style.opacity = "1";
      elements.showOnClick.style.transform = "translateY(0)";
      animateVerificationText();
    }, 300);

    // Start prize animation
    startPrizeAnimation();
  }

  function hideElements() {
    Array.from(elements.customerInfo.children).forEach((child) => {
      if (child.id !== "showOnClick") {
        child.style.opacity = "0";
        child.style.transform = "translateY(10px)";
        setTimeout(() => {
          child.style.display = "none";
        }, 300);
      }
    });

    Array.from(elements.alsoSection.children).forEach((child) => {
      child.style.opacity = "0";
      child.style.transform = "translateY(10px)";
      setTimeout(() => {
        child.style.display = "none";
      }, 300);
    });
  }

  function animateVerificationText() {
    let dotCount = 0;

    const interval = setInterval(() => {
      dotCount = (dotCount + 1) % 4;
      elements.showOnClick.textContent =
        "Verifying your award" + ".".repeat(dotCount);
    }, 500);

    state.animationIntervals.push(interval);
  }

  function startPrizeAnimation() {
    elements.drawSection.classList.remove("d-none");
    elements.drawImage.style.display = "block";
    elements.drawImage.style.opacity = "0";
    elements.drawImage.style.transform = "scale(0.8)";

    // Animate draw section in
    setTimeout(() => {
      elements.drawSection.style.opacity = "1";
      elements.drawImage.style.opacity = "1";
      elements.drawImage.style.transform = "scale(1)";
    }, 100);

    let currentIndex = 0;
    const totalImages = CONFIG.images.length;

    const interval = setInterval(() => {
      // Fade out current image
      elements.drawImage.style.opacity = "0";
      elements.drawImage.style.transform = "scale(0.9)";

      setTimeout(() => {
        elements.drawImage.src = CONFIG.images[currentIndex];

        // Fade in new image
        setTimeout(() => {
          elements.drawImage.style.opacity = "1";
          elements.drawImage.style.transform = "scale(1)";
        }, 50);

        currentIndex++;

        if (currentIndex >= totalImages) {
          clearInterval(interval);
          finishPrizeReveal();
        }
      }, 150);
    }, 300);

    state.animationIntervals.push(interval);
  }

  function finishPrizeReveal() {
    // Clear all animation intervals
    state.animationIntervals.forEach((interval) => clearInterval(interval));
    state.animationIntervals = [];

    // Show final prize with animation
    elements.drawImage.style.opacity = "0";
    elements.drawImage.style.transform = "scale(0.8) rotate(-5deg)";

    setTimeout(() => {
      elements.drawImage.src = CONFIG.finalPrize;

      setTimeout(() => {
        elements.drawImage.style.opacity = "1";
        elements.drawImage.style.transform = "scale(1) rotate(0deg)";

        // Add celebration effect
        elements.drawSection.classList.add("celebrate");

        setTimeout(() => {
          elements.drawSection.style.opacity = "0";
          elements.drawSection.style.transform = "translateY(20px)";

          setTimeout(() => {
            elements.drawSection.classList.add("d-none");

            // Animate adImage change
            elements.adImage.style.opacity = "0";
            elements.adImage.style.transform = "scale(0.9)";

            setTimeout(() => {
              elements.adImage.innerHTML = `<img src="${CONFIG.finalPrize}" alt="Final Prize" style="max-width:250px;" class="float">`;

              // Animate new content in
              setTimeout(() => {
                elements.adImage.style.opacity = "1";
                elements.adImage.style.transform = "scale(1)";
                showColorSelection();
              }, 300);
            }, 500);
          }, 500);
        }, 1500);
      }, 300);
    }, 300);
  }

  // Step 1: Color selection with animations
  function showColorSelection() {
    elements.finalResult.style.display = "block";
    elements.finalResult.style.opacity = "0";
    elements.finalResult.style.transform = "translateY(20px)";

    elements.finalResult.innerHTML = `
      <h2 class="slide-in-left">Congratulations!</h2>
      <p class="slide-in-right">Your prize is: <strong>iPhone 12 Pro (current market value: $1.299,99)</strong></p>
      <div id="codeSection" class="container pulse">
        Code: <span>AMA592-Z481-0N</span>
      </div>
      <p class="fade-in">Please select the specifications of your iPhone</p>
      <p class="fade-in">Choose the color you would like to have:</p>
      <div id="option-buttons" class="option-buttons">
        <button class="btn rounded-pill bg-warning option-btn" data-color="Pacific Blue">Pacific Blue</button>
        <button class="btn rounded-pill bg-warning option-btn" data-color="Graphite">Graphite</button>
        <button class="btn rounded-pill bg-warning option-btn" data-color="Silver">Silver</button>
        <button class="btn rounded-pill bg-warning option-btn" data-color="Gold">Gold</button>
      </div>
      <div class="cart-summary fade-in">
        <h3><i class="fa-solid fa-cart-shopping"></i></h3>
        <h3>Your price: 1,00$ shipping costs</h3>
      </div>
    `;

    // Animate final result in
    setTimeout(() => {
      elements.finalResult.style.opacity = "1";
      elements.finalResult.style.transform = "translateY(0)";

      // Add event listeners to color buttons with animation
      const colorButtons = elements.finalResult.querySelectorAll(".option-btn");
      colorButtons.forEach((button, index) => {
        // Stagger button animations
        button.style.opacity = "0";
        button.style.transform = "translateY(10px)";

        setTimeout(() => {
          button.style.opacity = "1";
          button.style.transform = "translateY(0)";
        }, index * 100);

        button.addEventListener("click", function () {
          // Add click animation
          this.style.transform = "scale(0.95)";
          setTimeout(() => {
            this.style.transform = "";
          }, 100);

          state.selectedColor = this.getAttribute("data-color");
          showStorageSelection();
        });
      });
    }, 100);
  }

  // Step 2: Storage selection with animations
  function showStorageSelection() {
    elements.finalResult.style.opacity = "0.8";
    elements.finalResult.style.transform = "scale(0.98)";

    setTimeout(() => {
      elements.finalResult.innerHTML = `
        <h2 class="slide-in-left">Congratulations!</h2>
        <p class="slide-in-right">Choose the storage capacity of your iPhone:</p>
        <div class="option-buttons">
          <button class="btn rounded-pill bg-info option-btn" data-storage="128GB">128GB</button>
          <button class="btn rounded-pill bg-info option-btn" data-storage="256GB">256GB</button>
          <button class="btn rounded-pill bg-info option-btn" data-storage="512GB">512GB</button>
        </div>
        <div class="cart-summary fade-in">
          <h3><i class="fa-solid fa-cart-shopping"></i></h3>
          <h3>Your price: 1,00$ shipping costs</h3>
        </div>
      `;

      // Animate content in
      elements.finalResult.style.opacity = "1";
      elements.finalResult.style.transform = "scale(1)";

      // Add event listeners to storage buttons
      const storageButtons =
        elements.finalResult.querySelectorAll(".option-btn");
      storageButtons.forEach((button, index) => {
        // Stagger button animations
        button.style.opacity = "0";
        button.style.transform = "translateY(10px)";

        setTimeout(() => {
          button.style.opacity = "1";
          button.style.transform = "translateY(0)";
        }, index * 100);

        button.addEventListener("click", function () {
          // Add click animation
          this.style.transform = "scale(0.95)";
          setTimeout(() => {
            this.style.transform = "";
          }, 100);

          state.selectedStorage = this.getAttribute("data-storage");
          showLoader();
        });
      });
    }, 300);
  }

  // Step 3: Loading animation with enhanced effects
  function showLoader() {
    elements.finalResult.style.opacity = "0.8";

    setTimeout(() => {
      elements.finalResult.innerHTML = `
        <div class="loader-container">
          <div class="spinner"></div>
          <p id="dotLoader">Loading</p>
        </div>
      `;

      elements.finalResult.style.opacity = "1";

      let dotCount = 0;
      const interval = setInterval(() => {
        dotCount = (dotCount + 1) % 4;
        document.getElementById("dotLoader").textContent =
          "Loading" + ".".repeat(dotCount);
      }, 400);

      state.animationIntervals.push(interval);

      setTimeout(() => {
        clearInterval(interval);
        runTypingAnimation();
      }, 2000);
    }, 300);
  }

  // Typing animation with enhanced effects
  function runTypingAnimation() {
    elements.finalResult.style.opacity = "0.8";

    setTimeout(() => {
      elements.finalResult.innerHTML = `<div id="typingDiv"></div>`;
      elements.finalResult.style.opacity = "1";

      const typingDiv = document.getElementById("typingDiv");
      typingDiv.style.minHeight = "100px";

      const lines = [
        "Preparing your iPhone 12 Pro...",
        "Configuring your selection...",
        "Finalizing order details...",
      ];

      let cycle = 0;

      function typeText(lines, callback) {
        let lineIndex = 0;
        let charIndex = 0;
        typingDiv.innerHTML = "";
        typingDiv.style.opacity = "0";

        setTimeout(() => {
          typingDiv.style.opacity = "1";

          function typeChar() {
            if (lineIndex < lines.length) {
              if (charIndex < lines[lineIndex].length) {
                typingDiv.innerHTML =
                  lines.slice(0, lineIndex).join("<br>") +
                  "<br>" +
                  lines[lineIndex].substring(0, charIndex + 1);
                charIndex++;
                setTimeout(typeChar, 50);
              } else {
                lineIndex++;
                charIndex = 0;
                setTimeout(typeChar, 500);
              }
            } else {
              typingDiv.style.opacity = "0";
              setTimeout(() => {
                typingDiv.style.opacity = "1";
                callback();
              }, 500);
            }
          }

          typeChar();
        }, 300);
      }

      function runCycle() {
        typeText(lines, () => {
          cycle++;
          if (cycle < 1) {
            runCycle();
          } else {
            showFinalConfirmation();
          }
        });
      }

      runCycle();
    }, 300);
  }

  // Step 4: Final confirmation with animations
  function showFinalConfirmation() {
    elements.finalResult.style.opacity = "0.8";
    elements.finalResult.style.transform = "scale(0.98)";

    setTimeout(() => {
      elements.finalResult.innerHTML = `
        <h3 class="slide-in-left">Your iPhone 12 Pro</h3>
        <p class="fade-in"><strong>Color:</strong> ${state.selectedColor}</p>
        <p class="fade-in"><strong>Storage:</strong> ${state.selectedStorage}</p>
        <p class="fade-in">You will receive <strong>[1] iPhone 12 Pro</strong> in 5 business days.</p>
        <button class="btn bg-warning rounded-pill px-4 mt-3 finalConfirmBtn pulse" id="finalConfirmBtn">Confirm And Order</button>
      `;

      elements.finalResult.style.opacity = "1";
      elements.finalResult.style.transform = "scale(1)";

      document
        .getElementById("finalConfirmBtn")
        .addEventListener("click", showConfirmationModal);
    }, 300);
  }

  // Modal functions with animations
  function showConfirmationModal() {
    elements.confirmationModal.style.display = "flex";
    elements.confirmationModal.style.opacity = "0";

    setTimeout(() => {
      elements.confirmationModal.style.opacity = "1";
    }, 10);
  }

  function closeModal() {
    elements.confirmationModal.style.opacity = "0";

    setTimeout(() => {
      elements.confirmationModal.style.display = "none";
    }, 300);
  }

  function confirmOrder() {
    // Add confirmation animation
    elements.confirmOrderBtn.style.transform = "scale(0.95)";
    elements.confirmOrderBtn.textContent = "Processing...";

    setTimeout(() => {
      elements.confirmOrderBtn.style.transform = "";
      elements.confirmOrderBtn.innerHTML = `<i class="fas fa-check"></i> Confirmed!`;

      setTimeout(() => {
        alert("Order Confirmed ✅");
        closeModal();

        // Add celebration effect to the whole page
        document.body.classList.add("celebrate");
        setTimeout(() => {
          document.body.classList.remove("celebrate");
        }, 2000);
      }, 1000);
    }, 500);
  }

  // Initialize the application
  init();
});
