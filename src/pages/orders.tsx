import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Orders: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Orders</title>
      </Head>
      <main className="max-w-4xl px-4 py-6 mx-auto bg-white shadow sm:rounded-lg sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <p className="mt-1 text-gray-600">Manage your orders here.</p>
        {/* Add components for order management */}
      </main>
    </div>
  );
};

export default Orders;
