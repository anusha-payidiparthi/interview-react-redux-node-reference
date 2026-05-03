import { isProduction } from '../config/env.js';
import { HttpError, sendJson } from '../utils/http.js';

export function handleError(error, res) {
  const isKnown = error instanceof HttpError;
  const statusCode = isKnown ? error.statusCode : 500;

  if (!isKnown) {
    console.error(error);
  }

  sendJson(res, statusCode, {
    error: {
      message: isKnown || !isProduction ? error.message : 'Internal server error',
      statusCode,
      details: error.details
    }
  });
}
