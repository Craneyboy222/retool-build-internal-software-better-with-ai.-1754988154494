import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input } from '../UI';

type SearchFormInputs = {
  query: string;
};

const SearchForm: React.FC = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<SearchFormInputs>();

  const onSubmit = async (data: SearchFormInputs) => {
    try {
      // Handle search logic
      console.log(data);
    } catch (error) {
      console.error('Search error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center space-x-2">
      <Input
        label="Search"
        {...register('query')}
        placeholder="Enter search term"
        aria-label="Search"
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Searching...' : 'Search'}
      </Button>
    </form>
  );
};

export default SearchForm;