export function errorHandler(err, req, res, next) {
  console.error("Erro interno:", err);
  res.status(500).json({
    erro: "Erro interno no servidor",
    detalhes: err.message,
  });
}