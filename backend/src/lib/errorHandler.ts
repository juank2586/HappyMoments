export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Recurso no encontrado') {
    super(404, message);
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Datos inválidos') {
    super(400, message);
  }
}

export class InternalServerError extends AppError {
  constructor(message = 'Error interno del servidor') {
    super(500, message, false);
  }
}

export const errorHandler = (error: unknown): { statusCode: number; message: string } => {
  if (error instanceof AppError) {
    return {
      statusCode: error.statusCode,
      message: error.message,
    };
  }

  if (error instanceof Error) {
    console.error('Error no controlado:', error.message);
  }

  return {
    statusCode: 500,
    message: 'Error interno del servidor',
  };
};