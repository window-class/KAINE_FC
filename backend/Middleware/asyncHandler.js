// Wrapper to catch async errors and pass them to the error handler
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res)).catch((err) => {
    next(err);
  });
};
