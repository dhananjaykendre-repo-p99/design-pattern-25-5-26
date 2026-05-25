// logger.js

const fs = require("fs");
const path = require("path");

class Logger {
    constructor() {
        // Prevent direct object creation
        if (Logger.instance) {
            return Logger.instance;
        }

        this.logFilePath = path.join(__dirname, "app.log");

        Logger.instance = this;
    }

    // Format log message
    formatMessage(level, message) {
        const timestamp = new Date().toISOString();
        return `[${timestamp}] [${level}] ${message}`;
    }

    // Write log to console
    writeToConsole(formattedMessage) {
        console.log(formattedMessage);
    }

    // Write log to file
    writeToFile(formattedMessage) {
        fs.appendFileSync(this.logFilePath, formattedMessage + "\n");
    }

    // Main log method
    log(level, message) {
        const formattedMessage = this.formatMessage(level, message);

        this.writeToConsole(formattedMessage);
        this.writeToFile(formattedMessage);
    }

    info(message) {
        this.log("INFO", message);
    }

    warn(message) {
        this.log("WARN", message);
    }

    error(message) {
        this.log("ERROR", message);
    }
}

// Export single instance
const logger = new Logger();
Object.freeze(logger);

module.exports = logger;