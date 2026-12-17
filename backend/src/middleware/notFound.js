export function notFound(req, res, next) {
  const err = new Error(`Маршрут ${req.method} ${req.originalUrl} не найден`);
  err.status = 404;
  next(err);
}
