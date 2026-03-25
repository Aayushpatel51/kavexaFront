import { TextEffect } from "@/components/motion-primitives/text-effect"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Image from 'next/image'

export default function HeroSection() {
    return (
        <>
            <main className="overflow-hidden">
                <section>
                    <div className="relative h-svh pt-24 overflow-hidden">
                        <div className="mx-auto max-w-5xl px-6">
                            <div className="relative text-center">

                                <Badge variant="destructive" className="text-primary p-4 font-semibold border border-primary !bg-primary/15">
                                    <span className="relative flex size-3 mr-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                        <span className="relative inline-flex size-3 rounded-full bg-primary"></span>
                                    </span>
                                    Coming Soon — Get Early Access
                                </Badge>

                                <div>
                                    <TextEffect
                                        preset="fade-in-blur"
                                        speedSegment={0.3}
                                        className="mx-auto mt-8 text-balance text-5xl max-md:font-semibold lg:mt-16"
                                    >
                                        Catch bugs, vulnerabilities, and bad code —
                                    </TextEffect>
                                    <TextEffect preset="fade-in-blur" speedSegment={0.3} className="mx-auto text-balance text-5xl max-md:font-semibold text-secondary">
                                        before your users do.
                                    </TextEffect>


                                    <TextEffect
                                        per="line"
                                        preset="fade-in-blur"
                                        speedSegment={0.3}
                                        delay={0.5}
                                        as="p"
                                        className="mx-auto mt-8 max-w-2xl text-balance text-lg">
                                        Automated security scanning, bug detection, and code quality checks in one platform. We're launching soon — join the waitlist and be first in.
                                    </TextEffect>
                                </div>

                                <div className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row">
                                    <div
                                        key={1}
                                        className="bg-secondary/30 rounded-[calc(var(--radius-lg)+0.125rem)] border p-0.5">
                                        <Button
                                            asChild
                                            size="lg"
                                            className="p-6">
                                            <a href="#callToAction">
                                                <span className="text-nowrap">Start Building</span>
                                            </a>
                                        </Button>
                                    </div>
                                    <Button
                                        key={2}
                                        asChild
                                        size="lg"
                                        variant="ghost"
                                        className="p-6">
                                        <a href="#callToAction">
                                            <span className="text-nowrap">Request a demo</span>
                                        </a>
                                    </Button>
                                </div>

                                <div>
                                    <Image
                                        src="/images/landing/heroImage.svg"
                                        alt="hero background"
                                        width={2102}
                                        height={1694}
                                        loading="eager"
                                        priority
                                        className="h-full w-full object-cover object-top opacity-40"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}