function handleSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    const whatsappMessage = `Hola, mi nombre es ${name}, mi correo es ${email}, mi WhatsApp es ${phone} y estoy interesado en el servicio ${service}.${message ? " Mensaje adicional: " + message : ""}`;

    const whatsappURL = `https://wa.me/593988363938?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

    document.getElementById("contactForm").reset();
}
