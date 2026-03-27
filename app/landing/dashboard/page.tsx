'use client';

import { useRouter } from 'next/navigation';

export default function Page() {
  const router = useRouter();
  const handleLogout = async () => {

    await fetch('/api/auth/logout', {
      method: 'POST',
    });
  
    router.replace('/login');
  };
  return <button onClick={handleLogout}>Logout</button>;

}