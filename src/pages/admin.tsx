import React from 'react';
import AdminLayout from '../components/AdminLayout';
import AdminDashboard from '../components/AdminDashboard';
import { NextPage } from 'next';

const AdminPage: NextPage = () => {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      <AdminDashboard />
    </AdminLayout>
  );
};

export default AdminPage;