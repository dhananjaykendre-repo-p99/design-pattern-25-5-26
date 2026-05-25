// notificationFactory.js

const {
    EmailNotification,
    SMSNotification,
    PushNotification
} = require("./notification");

class NotificationFactory {

    static createNotification(type) {

        switch (type.toLowerCase()) {

            case "email":
                return new EmailNotification();

            case "sms":
                return new SMSNotification();

            case "push":
                return new PushNotification();

            default:
                throw new Error("Invalid notification type");
        }
    }
}

module.exports = NotificationFactory;