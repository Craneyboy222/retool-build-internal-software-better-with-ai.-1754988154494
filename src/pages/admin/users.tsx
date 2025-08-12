import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import UserManagement from '../../components/UserManagement';
import { NextPage } from 'next';

const AdminUsersPage: NextPage = () => {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold">User Management</h1>
      <UserManagement />
    </AdminLayout>
  );
};

export default AdminUsersPage;