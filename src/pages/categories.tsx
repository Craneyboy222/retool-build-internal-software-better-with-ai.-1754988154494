import React from 'react';
import { useCategories } from '../hooks/useCategories';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import CategoryList from '../components/CategoryList';
import { NextPage } from 'next';

const CategoriesPage: NextPage = () => {
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load categories." />;

  return (
    <div>
      <h1 className="text-2xl font-bold">Categories</h1>
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;