import * as Joi from 'joi';

const dataSchema = Joi.object({
  /* Define schema here */
});

export const validateData = (data: any): boolean => {
  const { error } = dataSchema.validate(data);
  return !error;
};