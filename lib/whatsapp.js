export async function sendWhatsAppMessage(phone, message) {
  try {
    console.log("WhatsApp Message Sent");
    console.log(phone);
    console.log(message);

    // Future Twilio WhatsApp integration here

    return true;
  } catch (error) {
    console.log(error);
  }
}