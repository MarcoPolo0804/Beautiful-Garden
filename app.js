document.addEventListener("DOMContentLoaded", function () {
  const steps = document.querySelectorAll(".process-step");
  const details = document.querySelectorAll(".step-details");

  // Initialize first step as active
  let activeStep = 1;

  // Add click event to each step
  steps.forEach((step) => {
    step.addEventListener("click", function () {
      const stepNumber = this.getAttribute("data-step");

      // Update active step
      setActiveStep(stepNumber);
    });

    // Add hover effects
    step.addEventListener("mouseenter", function () {
      if (!this.classList.contains("active")) {
        this.style.transform = "translateY(-5px)";
      }
    });

    step.addEventListener("mouseleave", function () {
      if (!this.classList.contains("active")) {
        this.style.transform = "translateY(0)";
      }
    });
  });

  function setActiveStep(stepNumber) {
    // Remove active class from all steps and details
    steps.forEach((step) => step.classList.remove("active"));
    details.forEach((detail) => detail.classList.remove("active"));

    // Add active class to clicked step and corresponding details
    document
      .querySelector(`.process-step[data-step="${stepNumber}"]`)
      .classList.add("active");
    document.getElementById(`details-${stepNumber}`).classList.add("active");

    activeStep = stepNumber;
  }

  // Auto-advance steps (optional feature)
  function autoAdvance() {
    if (activeStep < 3) {
      setActiveStep(activeStep + 1);
    } else {
      setActiveStep(1);
    }
  }

  // Uncomment below to enable auto-advance every 5 seconds
  // setInterval(autoAdvance, 5000);
});
