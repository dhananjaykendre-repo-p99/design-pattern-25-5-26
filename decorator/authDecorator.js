// authDecorator.js

function withAuth(handler) {

    return function(req) {

        // Authentication check
        if (!req.user) {
            return {
                status: 401,
                message: "Unauthorized"
            };
        }

        // Continue to original handler
        return handler(req);
    };
}

module.exports = withAuth;