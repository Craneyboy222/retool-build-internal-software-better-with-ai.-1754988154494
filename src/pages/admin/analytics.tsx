import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import AnalyticsDashboard from '../../components/AnalyticsDashboard';
import { NextPage } from 'next';

const AdminAnalyticsPage: NextPage = () => {
  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold">Analytics</h1>
      <AnalyticsDashboard />
    </AdminLayout>
  );
};

export default AdminAnalyticsPage;