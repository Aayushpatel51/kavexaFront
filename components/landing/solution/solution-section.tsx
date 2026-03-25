import { CircleCheck } from 'lucide-react'

export default function SolutionSection() {
    return (
        <section>
            <div className="bg-muted dark:bg-background py-24 md:py-32">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="mx-auto max-w-md px-6 [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,#000_70%,transparent_100%)]">
                        <div className="bg-background dark:bg-muted/50 rounded-xl border px-6 pb-12 pt-3 shadow-xl">
                            <Integration
                                icon={<CircleCheck />}
                                name="Scans your codebase"
                                description=""
                            />
                            <Integration
                                icon={<CircleCheck />}
                                name="Detects bugs & vulnerabilities"
                                description=""
                            />
                            <Integration
                                icon={<CircleCheck />}
                                name="Flags bad coding patterns"
                                description=""
                            />
                        </div>
                    </div>
                    <div className="mx-auto mt-6 max-w-lg space-y-6 text-center">
                        <h2 className="text-balance text-3xl font-semibold md:text-4xl lg:text-5xl">Kavexa catches what you miss</h2>
                        <p className="text-muted-foreground">Drop the manual checklists. Our scanning engine reads your code like a senior engineer, catching edge cases instantly.</p>                        
                    </div>
                </div>
            </div>
        </section>
    )
}

const Integration = ({ icon, name, description }: { icon: React.ReactNode; name: string; description: string }) => {
    return (
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-dashed py-3 last:border-b-0">
            <div className="bg-muted border-foreground/5 flex size-12 items-center justify-center rounded-lg border">{icon}</div>
            <div className="space-y-0.5">
                <h3 className="text-sm font-medium">{name}</h3>
                <p className="text-muted-foreground line-clamp-1 text-sm">{description}</p>
            </div>
        </div>
    )
}