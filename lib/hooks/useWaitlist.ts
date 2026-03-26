// nextjs/lib/hooks/useWaitlist.ts
'use client';

import { useMutation } from '@tanstack/react-query';
import { WaitlistService, Waitlist } from '@/lib/services/waitlist.service';
import { toast } from 'sonner';

type UseJoinWaitlistOptions = {
  onSuccess?: () => void;  // ← accept callback
}

export function useJoinWaitlist(options?: UseJoinWaitlistOptions) {
  return useMutation({
    mutationFn: (data: Waitlist) => WaitlistService.join(data),
    onSuccess: (res) => {
      toast.success('You are on the list!', {
        description: 'We will notify you when we launch.',
      })
      options?.onSuccess?.()
    },
    onError: (err: Error) => {
      toast.error('Something went wrong', {
        description: 'Please try again later',
      })
    },
  });
}