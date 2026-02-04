document.addEventListener("DOMContentLoaded", function () {
  const modalOverlay = document.getElementById("consultationModal");
  const openButtons = document.querySelectorAll(".open-consultation-modal");
  const closeButton = document.querySelector(".modal-close");
  const consultationForm = document.getElementById("consultationForm");

  if (!modalOverlay) return;

  // Open Modal
  openButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden"; // Prevent scrolling
    });
  });

  // Close Modal
  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = ""; // Restore scrolling
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeModal);
  }

  // Close when clicking outside
  modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Handle Form Submission
  if (consultationForm) {
    consultationForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("modalName").value.trim();
      const email = document.getElementById("modalEmail").value.trim();
      const phone = document.getElementById("modalPhone").value.trim();
      const service = document.getElementById("modalService").value;
      const message = document.getElementById("modalMessage").value.trim();

      if (!name || !email || !phone || !service) {
        alert("Por favor complete todos los campos obligatorios.");
        return;
      }

      // Construct WhatsApp Message
      const text = `Hola, deseo agendar una consulta.
Nombre: ${name}
Correo: ${email}
WhatsApp: ${phone}
Servicio de interés: ${service}
Mensaje: ${message}`;

      const encodedText = encodeURIComponent(text);
      const phoneNumber = "593988363938";
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

      // Open WhatsApp
      window.open(whatsappUrl, "_blank");

      // Optional: Reset form and close modal
      consultationForm.reset();
      closeModal();
    });
  }
});
