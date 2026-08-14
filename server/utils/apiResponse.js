export const sendSuccess = (res, statusCode, data, extra = {}) => {
  res.status(statusCode).json({ success: true, data, ...extra });
};
