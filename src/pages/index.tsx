import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import 'tailwindcss/tailwind.css';

const Home: NextPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Home</title>
        <meta name="description" content="Welcome to the Enterprise Application" />
      </Head>
      <main className="p-4 sm:p-6 lg:p-8">
        <h1 className="text-4xl font-bold text-center text-gray-800">Welcome to the Enterprise App</h1>
        <p className="mt-4 text-center text-gray-700">A powerful tool for building and managing your internal systems.</p>
        <div className="mt-6 flex justify-center">
          <Link href="/dashboard">
            <a className="px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Go to Dashboard</a>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;
