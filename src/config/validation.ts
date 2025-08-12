/* Validation rules */
import { body, param, validationResult } from 'express-validator';

export const validateUserId = param('id').isUUID().withMessage('Invalid user ID.');
export const validateToolBody = [
  body('name').isString().isLength({ min: 3 }).withMessage('Tool name must be at least 3 characters long.'),
  body('config').isObject().withMessage('Tool configuration must be an object.')
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};