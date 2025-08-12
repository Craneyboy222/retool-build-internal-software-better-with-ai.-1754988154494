import { useState, useCallback } from 'react';

export const useValidation = (rules: Record<string, (value: string) => string | null>) => {
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const validate = useCallback((field: string, value: string) => {
    const rule = rules[field];
    if (rule) {
      const error = rule(value);
      setErrors(prev => ({ ...prev, [field]: error }));
      return error;
    }
    return null;
  }, [rules]);

  return { errors, validate };
};