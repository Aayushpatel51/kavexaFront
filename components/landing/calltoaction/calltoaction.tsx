'use client'

import { Button } from '@/components/ui/button'
import { Mail, SendHorizonal } from 'lucide-react'
import { useRef, useState } from 'react'
import { useJoinWaitlist } from '@/lib/hooks/useWaitlist'

export default function CallToAction() {
    const emailRef = useRef<HTMLInputElement>(null) 
  
    const { mutate, isPending, isSuccess } = useJoinWaitlist({
    onSuccess: () => {
      if (emailRef.current) {
        emailRef.current.value = ''
      }
    }
  });

    const [emailError, setEmailError] = useState('')

    const validateEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const form = e.currentTarget
        const email = (form.elements.namedItem('email') as HTMLInputElement).value
        if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address')
        } else {
            mutate({ email });
            setEmailError('')
        }
    }

    return (
        <section id="callToAction" className="py-16 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="text-center">
                    <h2 className="text-balance text-4xl font-semibold lg:text-5xl">Start Building</h2>
                    <p className="mt-4">Libero sapiente aliquam quibusdam aspernatur.</p>

                    <form                        
                        onSubmit={handleSubmit}
                        className="mx-auto mt-10 max-w-sm lg:mt-12">
                        <div className="bg-background has-[input:focus]:ring-muted relative grid grid-cols-[1fr_auto] items-center rounded-[calc(var(--radius)+0.75rem)] border pr-3 shadow shadow-zinc-950/5 has-[input:focus]:ring-2">
                            <Mail className="text-caption pointer-events-none absolute inset-y-0 left-5 my-auto size-5" />

                            <input
                                ref={emailRef}
                                placeholder="Your mail address"
                                className="h-14 w-full bg-transparent pl-12 focus:outline-none"
                                id="email"
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                disabled={isPending}
                            />

                            <div className="md:pr-1.5 lg:pr-0">
                                <Button
                                    type="submit"   
                                    disabled={isPending}
                                    aria-label="submit"
                                    className="rounded-(--radius) cursor-pointer">
                                    <span className="hidden md:block">{isPending ? 'Joining...' : 'Get Started'}</span>
                                    <SendHorizonal
                                        className="relative mx-auto size-5 md:hidden"
                                        strokeWidth={2}
                                    />
                                </Button>
                            </div>
                        </div>
                        {emailError && (
                            <p className="mt-2 text-sm text-red-500">
                                {emailError}
                            </p>
                        )}                
                    </form>
                </div>
            </div>
        </section>
    )
}