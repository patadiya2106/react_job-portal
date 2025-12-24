
const successResponse = (status, error, message, data) => {
    return {
        status,
        error,
        message,
        data,
    };
};

const errorResponse = (status, error, message) => {
    return {
        status,
        error,
        message,
    };
};

module.exports = {
    successResponse,
    errorResponse,
};
