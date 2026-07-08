/**
 * payload: {
 *   success: boolean;
 *   message: string;
 *   data: any
 * }
 */

export function AppResponse(res, statusCode, payload) {
  return res.status(statusCode).json(payload);
}
