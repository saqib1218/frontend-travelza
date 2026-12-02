// WhatsApp click-to-chat link. Set the business number in international
// format without "+", spaces or dashes, e.g. "923001234567".
const WHATSAPP_NUMBER = "447428703540";

const message = "Hello Travelza, I have a question about my visa application.";

const waMeUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export default waMeUrl;
