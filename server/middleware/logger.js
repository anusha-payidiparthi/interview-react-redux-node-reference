export function logRequest(req, res) {
  const startedAt = performance.now();

  res.on('finish', () => {
    const ms = Math.round(performance.now() - startedAt);
    console.log(`${req.method} ${req.url} -> ${res.statusCode} ${ms}ms`);
  });
}
