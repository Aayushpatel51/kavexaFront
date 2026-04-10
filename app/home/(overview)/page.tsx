'use client';

import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";
import Link from 'next/link'
import AccountSummary from "@/components/home/account-summary";
import WalletBalance from "@/components/home/wallet-balance";

export default function Page() {
  const { user } = useAuthStore();
  return (
    <section>
      <div className="text-center">
        <h1 className="mb-4 text-center text-xl md:text-2xl">
          Welcome back, {user?.fname} {user?.lname}
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-center text-muted-foreground">
          Automated security scanning, bug detection, and code quality checks in one platform. We're launching soon — join the waitlist and be first in.
        </p>

        <div className="space-x-4">
          <Button asChild className="mt-8 cursor-pointer"><Link href="/dashboard">Go To Dashboard</Link></Button>

          <Button
            asChild
            variant="link"
            className="px-2">
            <Link href="/dashboard/chat">Start Yout Test</Link>
          </Button>
        </div>
      </div>

      <div className="flex justify-between flex-col md:flex-row gap-20 mt-10">
        <AccountSummary />

        <WalletBalance />
      </div>
    </section>
  )


}