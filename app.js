// SINGLETON
const logger = require("./singleton/logger");

logger.info("Application started");
logger.warn("Memory usage is high");
logger.error("Database connection failed");


// FACTORY
const NotificationFactory = require("./factory/factory");

const emailService =
    NotificationFactory.createNotification("email");

emailService.send("Welcome to our platform!");

const smsService =
    NotificationFactory.createNotification("sms");

smsService.send("Your OTP is 1234");

const pushService =
    NotificationFactory.createNotification("push");

pushService.send("You have a new message");



// BUILDER

const UserBuilder = require("./builder/userBuilder");

const user = new UserBuilder(
    "Dhananjay",
    "dhananjay@gmail.com"
)
.setAge(22)
.setCountry("India")
.setProfession("Software Developer")
.build();

console.log(user.getDetails());



// ADAPTOR

const RestAPIAdapter =
    require("./adaptor/adaptor");

const notificationService =
    new RestAPIAdapter();

const response =
    notificationService.send(
        "Welcome to the platform!"
    );

console.log(response);

// DECORATOR

const { getProfile } =
    require("./decorator/apiHandler");

const withAuth =
    require("./decorator/authDecorator");

const protectedProfileHandler =
    withAuth(getProfile);


const req1 = {
    user: {
        id: 1,
        name: "Dhananjay"
    }
};

console.log(
    protectedProfileHandler(req1)
);

const req2 = {};

console.log(
    protectedProfileHandler(req2)
);