// notifications.js

class EmailNotification {
    send(message) {
        console.log(`📧 Sending EMAIL: ${message}`);
    }
}

class SMSNotification {
    send(message) {
        console.log(`📱 Sending SMS: ${message}`);
    }
}

class PushNotification {
    send(message) {
        console.log(`🔔 Sending PUSH notification: ${message}`);
    }
}

module.exports = {
    EmailNotification,
    SMSNotification,
    PushNotification
};