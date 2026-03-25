// nextjs/lib/services/waitlist.service.ts
export interface Waitlist {
    email: string;
  }
  
  export interface WaitlistResponse {
    message: string;
    success: boolean;
  }
  
  const BASE = '/api/proxy';
  
  export const WaitlistService = {
    join: (data: Waitlist): Promise<WaitlistResponse> =>
      fetch(`${BASE}/waitlist/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).then(async r => {
        if (!r.ok) {
          const err = await r.json();
          throw new Error(err.message || 'Failed to join waitlist');
        }
        return r.json();
      }),
  };