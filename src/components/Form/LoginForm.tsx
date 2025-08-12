import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

type LoginFormInputs = z.infer<typeof loginSchema>;

const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      // Handle login logic
      console.log(data);
    } catch (error) {
      console.error('Login error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        aria-invalid={!!errors.email}
      />
      <Input
        label="Password"
        type="password"
        {...register('password')}
        error={errors.password?.message}
        aria-invalid={!!errors.password}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Loading...' : 'Login'}
      </Button>
    </form>
  );
};

export default LoginForm;