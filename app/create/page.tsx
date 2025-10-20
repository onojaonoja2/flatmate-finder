'use client';

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';

type FormData = {
  fullName: string;
  ageOrOccupation: string;
  location: string;
  bio: string;
  linkedInUrl: string;
};

export default function CreateProfile() {
  const { register, handleSubmit } = useForm<FormData>();
  const router = useRouter();

  const onSubmit = async (data: FormData) => {
    await fetch('/api/profiles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    router.push('/');
  };

  return (
    <div className="max-w-md mx-auto p-4 pt-16">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...register('fullName')} placeholder="Full Name" className="w-full p-2 border border-bg-secondary rounded bg-bg-primary text-text-primary" required />
        <input {...register('ageOrOccupation')} placeholder="Age or Occupation" className="w-full p-2 border border-bg-secondary rounded bg-bg-primary text-text-primary" required />
        <input {...register('location')} placeholder="Location (City)" className="w-full p-2 border border-bg-secondary rounded bg-bg-primary text-text-primary" required />
        <textarea {...register('bio')} placeholder="Short Bio" className="w-full p-2 border border-bg-secondary rounded bg-bg-primary text-text-primary" required />
        <input {...register('linkedInUrl')} placeholder="LinkedIn URL" className="w-full p-2 border border-bg-secondary rounded bg-bg-primary text-text-primary" required />
        <button type="submit" className="bg-blue-500 text-black dark:text-white p-2 rounded">Submit</button>
      </form>
    </div>
  );
}