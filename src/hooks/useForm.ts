import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: Record<keyof T, string>;
}

export const useForm = <T>(initialValues: T) => {
  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {} as Record<keyof T, string>,
  });

  const handleChange = (key: keyof T) => (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({
      ...formState,
      values: {
        ...formState.values,
        [key]: event.target.value,
      },
    });
  };

  const setFieldError = (key: keyof T, error: string) => {
    setFormState({
      ...formState,
      errors: {
        ...formState.errors,
        [key]: error,
      },
    });
  };

  return { formState, handleChange, setFieldError };
};