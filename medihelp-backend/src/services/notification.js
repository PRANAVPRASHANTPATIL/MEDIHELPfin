const admin = require("firebase-admin");
const twilio = require("twilio");

admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
  })
});

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN);

async function sendPushNotification(token, message) {
  await admin.messaging().send({
    token,
    notification: { title: "MediHelp Reminder", body: message }
  });
}

async function sendSMS(phone, message) {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_NUMBER,
    to: phone
  });
}

module.exports = { sendPushNotification, sendSMS };