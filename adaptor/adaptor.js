// restApiAdapter.js

const ExternalRestAPI = require("./externalApi");

class RestAPIAdapter {

    constructor() {
        this.api = new ExternalRestAPI();
    }

    send(message) {

        // Convert internal format
        // to external API format
        const payload = {
            body: message,
            timestamp: new Date().toISOString()
        };

        const response =
            this.api.makeRequest(payload);

        return response;
    }
}

module.exports = RestAPIAdapter;