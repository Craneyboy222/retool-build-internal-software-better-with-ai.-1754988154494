import React from 'react';
import { NextPage } from 'next';
import { useForm } from 'react-hook-form';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

interface LoginFormInputs {
  email: string;
  password: string;
}

const Login: NextPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();

  const onSubmit = (data: LoginFormInputs) => {
    // Handle login logic
    console.log(data);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Login</title>
      </Head>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md p-8 space-y-4 bg-white rounded-md shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            {...register('email', { required: 'Email is required' })}
            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
          />
          {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            {...register('password', { required: 'Password is required' })}
            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
          />
          {errors.password && <span className="text-xs text-red-500">{errors.password.message}</span>}
        </div>
        <button type="submit" className="w-full py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Login</button>
      </form>
    </div>
  );
};

export default Login;
