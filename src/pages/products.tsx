import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Products: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Products</title>
      </Head>
      <main className="max-w-4xl px-4 py-6 mx-auto bg-white shadow sm:rounded-lg sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Products</h1>
        <p className="mt-1 text-gray-600">Manage your products here.</p>
        {/* Add components for product listing */}
      </main>
    </div>
  );
};

export default Products;
