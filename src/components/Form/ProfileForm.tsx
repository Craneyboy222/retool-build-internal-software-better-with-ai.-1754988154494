import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button, Input } from '../UI';

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email()
});

type ProfileFormInputs = z.infer<typeof profileSchema>;

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>({
    resolver: zodResolver(profileSchema)
  });

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Handle profile update logic
      console.log(data);
    } catch (error) {
      console.error('Profile update error', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
      <Input
        label="First Name"
        {...register('firstName')}
        error={errors.firstName?.message}
        aria-invalid={!!errors.firstName}
      />
      <Input
        label="Last Name"
        {...register('lastName')}
        error={errors.lastName?.message}
        aria-invalid={!!errors.lastName}
      />
      <Input
        label="Email"
        type="email"
        {...register('email')}
        error={errors.email?.message}
        aria-invalid={!!errors.email}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Loading...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;