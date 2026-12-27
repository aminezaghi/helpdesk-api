export function notFound(req, res) {
  return res.status(404).json({ message: 'Route introuvable' });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Données invalides', details: error.message });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant invalide' });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: 'Cette valeur existe déjà' });
  }

  const status = error.status || 500;
  if (status >= 500) console.error(error);
  return res.status(status).json({
    message: status >= 500 ? 'Erreur interne du serveur' : error.message
  });
}
