// apiHandlers.js

function getProfile(req) {
    return {
        status: 200,
        message: `Welcome ${req.user.name}`
    };
}

module.exports = {
    getProfile
};