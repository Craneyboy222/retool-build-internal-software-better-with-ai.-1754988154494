import React from 'react';
import { NextPage } from 'next';
import Head from 'next/head';
import 'tailwindcss/tailwind.css';

const Profile: NextPage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Enterprise App - Profile</title>
      </Head>
      <main className="max-w-2xl px-4 py-6 mx-auto bg-white shadow sm:rounded-lg sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900">User Profile</h1>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <p className="mt-1 text-gray-500">John Doe</p>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <p className="mt-1 text-gray-500">john.doe@example.com</p>
        </div>
        <div className="mt-4">
          <button className="px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">Edit Profile</button>
        </div>
      </main>
    </div>
  );
};

export default Profile;
