// externalRestApi.js

class ExternalRestAPI {

    makeRequest(payload) {
        console.log("Calling external REST API...");
        console.log(payload);

        return {
            status: 200,
            message: "Success"
        };
    }
}

module.exports = ExternalRestAPI;