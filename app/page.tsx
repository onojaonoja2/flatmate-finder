'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Profile = {
  id: number;
  fullName: string;
  bio: string;
  profileImage: string;
  location: string;
};

export default function Home() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProfiles();
  }, []);

  const fetchProfiles = () => {
    fetch('/api/profiles')
      .then(res => res.json())
      .then(setProfiles);
  };

  const filteredProfiles = profiles.filter(p => 
    p.fullName.toLowerCase().includes(search.toLowerCase()) || 
    p.location.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this profile?')) {
      await fetch(`/api/profiles/${id}`, { method: 'DELETE' });
      fetchProfiles(); // Refresh list
    }
  };

  return (
    <div className="p-4 pt-16">
      <Link href="/create" className="bg-blue-500 text-black dark:text-white p-2 rounded mb-4 inline-block">Create Profile</Link>
      <input 
        type="text" 
        placeholder="Search by name or location" 
        value={search} 
        onChange={e => setSearch(e.target.value)} 
        className="w-full p-2 border border-bg-secondary rounded mb-4 bg-bg-primary text-text-primary" 
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProfiles.map(profile => (
          <div key={profile.id} className="bg-primary p-4 rounded shadow hover:scale-105 transition-transform">
            <img src={profile.profileImage} alt={profile.fullName} className="w-16 h-16 rounded-full mb-2" />
            <h2 className="font-bold text-text-primary">{profile.fullName}</h2>
            <p className="text-text-secondary">{profile.bio}</p>
            <div className="mt-2">
              <Link href={`/edit/${profile.id}`} className="text-accent-primary mr-2">Edit</Link>
              <button onClick={() => handleDelete(profile.id)} className="bg-red-500 text-white p-1 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}