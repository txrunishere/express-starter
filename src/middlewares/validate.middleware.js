import { AppError } from "../utils/AppError.js";

export const validate = (schema) => (req, res, next) => {
  const parsedResult = schema.safeParse(req.body);

  if (!parsedResult.success) {
    const errors = parsedData.error.issues.map((error) => ({
      field: error.path.join("."),
      message: error.message,
    }));

    throw new AppError(
      errors.map((e) => `${e.field}: ${e.message}`).join(", "),
      400,
    );
  }

  req.body = parsedResult.data;
  next();
};
