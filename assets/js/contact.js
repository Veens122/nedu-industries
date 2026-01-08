document.addEventListener("DOMContentLoaded", function () {
  emailjs.init("Tt_60gK7reuM0K5HW");

  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const notification = document.getElementById("notification");

  if (!contactForm) return;

  // Handle form submission
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = "Sending...";
    submitBtn.disabled = true;
    notification.style.display = "none";

    try {
      const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
        date: new Date().toLocaleString(),
        to_email: "info@nedu.co.uk",
      };

      await emailjs.send("service_rnpkz7b", "template_6onzub8", templateParams);

      showNotification(
        `Thank you ${templateParams.from_name}! Your message has been sent successfully.`,
        "success"
      );

      contactForm.reset();
    } catch (error) {
      console.error(error);
      showNotification(
        "Sorry, something went wrong. Please try again later.",
        "error"
      );
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });

  function showNotification(message, type) {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.style.display = "block";

    if (type === "success") {
      setTimeout(() => {
        notification.style.display = "none";
      }, 5000);
    }
  }
});
