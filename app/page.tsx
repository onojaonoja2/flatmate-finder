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
    fetch('/api/profiles')
      .then(res => res.json())
      .then(setProfiles);
  }, []);

  const filteredProfiles = profiles.filter(p => 
    p.fullName.toLowerCase().includes(search.toLowerCase()) || 
    p.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Flatmate Finder</h1>
      <Link href="/create" className="bg-green-500 text-white p-2 rounded mb-4 inline-block">Create Profile</Link>
      <input 
        type="text" 
        placeholder="Search by name or location" 
        value={search} 
        onChange={e => setSearch(e.target.value)} 
        className="w-full p-2 border mb-4" 
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProfiles.map(profile => (
          <div key={profile.id} className="border p-4 rounded shadow">
            <img src={profile.profileImage} alt={profile.fullName} className="w-16 h-16 rounded-full mb-2" />
            <h2 className="font-bold">{profile.fullName}</h2>
            <p>{profile.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}