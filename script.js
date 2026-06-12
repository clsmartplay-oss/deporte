const WHATSAPP_NUMBER = "59897390621";
const WHATSAPP_MESSAGE = "Quiero mi usuario para deportes de Ganamos";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
  link.href = whatsappUrl;
  link.addEventListener("click", () => {
    if (typeof fbq === "function") {
      fbq("trackCustom", "WhatsAppClick", {
        content_name: "Hablar por WhatsApp",
        destination: "WhatsApp",
      });
    }
  });
});
