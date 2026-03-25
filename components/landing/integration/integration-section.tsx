import * as React from 'react'
import { Bug, ShieldAlert, FileExclamationPoint } from 'lucide-react'
import { Card } from '@/components/ui/card'

export default function IntegrationsSection() {
    return (
        <section>
            <div className="py-32">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="text-center">
                        <h2 className="text-balance text-3xl font-semibold md:text-4xl">Shipping code shouldn't feel like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">gamble</span></h2>
                        <p className="text-muted-foreground mt-6">You write code to build things, not to spend hours tracking down elusive bugs and arguing over PR quality.</p>
                    </div>

                    <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        <IntegrationCard
                            title="Bugs slipping into production"
                            description="The anxiety of a Friday deploy. Users finding runtime errors that your unit tests completely missed.">                            
                            <Bug />
                        </IntegrationCard>

                        <IntegrationCard
                            title="Security vulnerabilities you didn't catch"
                            description="Exposed secrets, outdated dependencies, and injection flaws sitting quietly in your codebase waiting for an attacker.">                            
                            <ShieldAlert />
                        </IntegrationCard>

                        <IntegrationCard
                            title="Messy code slowing you down"
                            description="Tech debt piling up. Spaghetti code making it impossible to onboard new developers or add features quickly.">                            
                            <FileExclamationPoint />
                        </IntegrationCard>                        
                    </div>
                </div>
            </div>
        </section>
    )
}

const IntegrationCard = ({ title, description, children }: { title: string; description: string; children: React.ReactNode;}) => {
    return (
        <Card className="p-6">
            <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">{children}</div>

                <div className="space-y-2 py-6">
                    <h3 className="text-base font-medium">{title}</h3>
                    <p className="text-muted-foreground text-sm">{description}</p>
                </div>
            </div>
        </Card>
    )
}