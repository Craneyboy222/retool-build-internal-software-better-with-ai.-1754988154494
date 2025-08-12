import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Dashboard: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Dashboard</title>
      </Head>
      <header className="bg-white shadow">
        <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        </div>
      </header>
      <main>
        <div className="py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="px-4 py-6 bg-white shadow sm:rounded-lg sm:px-0">
            <h2 className="text-xl font-medium text-gray-900">Tool Management</h2>
            <p className="mt-1 text-gray-600">Build and manage your internal tools here.</p>
            {/* Add components for tool management */}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
