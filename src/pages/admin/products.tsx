import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import ProductManagement from '../../components/ProductManagement';
import { NextPage } from 'next';

const AdminProductsPage: NextPage = () => {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold">Product Management</h1>
      <ProductManagement />
    </AdminLayout>
  );
};

export default AdminProductsPage;