import React from 'react';
import { useRouter } from 'next/router';
import { useCategory } from '../../hooks/useCategory';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';
import CategoryDetails from '../../components/CategoryDetails';
import { NextPage } from 'next';

const CategoryDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data: category, isLoading, error } = useCategory(id as string);

  if (isLoading) return <LoadingSpinner />;
  if (error || !category) return <ErrorAlert message="Category not found." />;

  return (
    <div>
      <h1 className="text-2xl font-bold">Category Details</h1>
      <CategoryDetails category={category} />
    </div>
  );
};

export default CategoryDetailPage;