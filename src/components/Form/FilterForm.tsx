import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Select } from '../UI';

const categories = ['Category 1', 'Category 2', 'Category 3']; // Example categories

type FilterFormInputs = {
  category: string;
};

const FilterForm: React.FC = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FilterFormInputs>();

  const onSubmit = async (data: FilterFormInputs) => {
    try {
      // Handle filter logic
      console.log(data);
    } catch (error) {
      console.error('Filter error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center space-x-2">
      <Select
        label="Category"
        {...register('category')}
        aria-label="Category"
      >
        <option value="">Select a category</option>
        {categories.map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
      </Select>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Filtering...' : 'Apply Filter'}
      </Button>
    </form>
  );
};

export default FilterForm;