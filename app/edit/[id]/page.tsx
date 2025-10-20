'use client';

import { useForm } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { useEffect } from 'react';

type FormData = {
  fullName: string;
  ageOrOccupation: string;
  location: string;
  bio: string;
  linkedInUrl: string;
};

export default function EditProfile() {
  const params = useParams();
  const id = params.id as string;
  const { register, handleSubmit, reset } = useForm<FormData>();
  const router = useRouter();

  useEffect(() => {
    fetch(`/api/profiles/${id}`)
      .then(res => res.json())
      .then(reset); // Pre-fill form with data
  }, [id, reset]);

  const onSubmit = async (data: FormData) => {
    await fetch(`/api/profiles/${id}`, {
      method: 'PUT',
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
        <button type="submit" className="bg-blue-500 text-black dark:text-white p-2 rounded">Update</button>
      </form>
    </div>
  );
}