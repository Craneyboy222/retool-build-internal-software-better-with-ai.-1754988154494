import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Textarea } from '../UI';

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  stock: z.number().int().nonnegative('Stock must be non-negative')
});

type ProductFormInputs = z.infer<typeof productSchema>;

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema)
  });

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Handle product creation logic
      console.log(data);
    } catch (error) {
      console.error('Product creation error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <Input
        label="Product Name"
        {...register('name')}
        error={errors.name?.message}
        aria-invalid={!!errors.name}
      />
      <Textarea
        label="Description"
        {...register('description')}
        error={errors.description?.message}
        aria-invalid={!!errors.description}
      />
      <Input
        label="Price"
        type="number"
        step="0.01"
        {...register('price', { valueAsNumber: true })}
        error={errors.price?.message}
        aria-invalid={!!errors.price}
      />
      <Input
        label="Stock"
        type="number"
        {...register('stock', { valueAsNumber: true })}
        error={errors.stock?.message}
        aria-invalid={!!errors.stock}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Loading...' : 'Save Product'}
      </Button>
    </form>
  );
};

export default ProductForm;