import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input, Select } from '../UI';

const orderSchema = z.object({
  customerName: z.string().min(1, 'Customer name is required'),
  product: z.string().min(1, 'Product selection is required'),
  quantity: z.number().int().positive('Quantity must be positive')
});

type OrderFormInputs = z.infer<typeof orderSchema>;

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>({
    resolver: zodResolver(orderSchema)
  });

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Handle order processing logic
      console.log(data);
    } catch (error) {
      console.error('Order processing error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <Input
        label="Customer Name"
        {...register('customerName')}
        error={errors.customerName?.message}
        aria-invalid={!!errors.customerName}
      />
      <Select
        label="Product"
        {...register('product')}
        error={errors.product?.message}
        aria-invalid={!!errors.product}
      >
        <option value="">Select a product</option>
        {/* Map through product options */}
      </Select>
      <Input
        label="Quantity"
        type="number"
        {...register('quantity', { valueAsNumber: true })}
        error={errors.quantity?.message}
        aria-invalid={!!errors.quantity}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Loading...' : 'Place Order'}
      </Button>
    </form>
  );
};

export default OrderForm;