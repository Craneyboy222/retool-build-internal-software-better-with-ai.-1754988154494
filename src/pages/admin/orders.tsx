import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import OrderManagement from '../../components/OrderManagement';
import { NextPage } from 'next';

const AdminOrdersPage: NextPage = () => {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold">Order Management</h1>
      <OrderManagement />
    </AdminLayout>
  );
};

export default AdminOrdersPage;