
const success = (res, message, data = {}) => {
    return res.status(200).json({
        success: true,
        message,
        data,
    });
};

const error = (res, message, statusCode = 500) => {
    return res.status(statusCode).json({
        success: false,
        message,
        data: {},
    });
};

module.exports = {
    success,
    error,
};
