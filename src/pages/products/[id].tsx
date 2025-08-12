import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const ProductDetail: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Product Details</title>
      </Head>
      <main className="max-w-4xl px-4 py-6 mx-auto bg-white shadow sm:rounded-lg sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">Product Details</h1>
        <p className="mt-1 text-gray-600">Details for product ID: {id}</p>
        {/* Add components for product details */}
      </main>
    </div>
  );
};

export default ProductDetail;
