import React from 'react';
import { useRouter } from 'next/router';
import { useOrder } from '../../hooks/useOrder';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import OrderDetails from '../../components/OrderDetails';
import { NextPage } from 'next';

const OrderDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data: order, isLoading, error } = useOrder(id as string);

  if (isLoading) return <LoadingSpinner />;
  if (error || !order) return <ErrorAlert message="Order not found." />;

  return (
    <div>
      <h1 className="text-2xl font-bold">Order Details</h1>
      <OrderDetails order={order} />
    </div>
  );
};

export default OrderDetailPage;