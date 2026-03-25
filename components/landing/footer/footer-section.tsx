import Logo  from '@/components/logos/logo'
import Link from 'next/link'

const links = [
    { title: 'Features', href: '#features' },
    { title: 'How it Works', href: '#howitworks' },
    { title: 'Waitlist', href: '#callToAction' }, 
]

export default function FooterSection() {
    return (
        <footer className="bg-muted py-16">
            <div className="mx-auto max-w-5xl px-6">
                <Link
                    href="/"
                    aria-label="go home"
                    className="mx-auto block size-fit">
                    <Logo /> Kavexa
                </Link>

                <div className="my-8 flex flex-wrap justify-center gap-6">
                    {links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.href}
                            className="text-muted-foreground hover:text-primary block duration-150">
                            <span>{link.title}</span>
                        </Link>
                    ))}
                </div>

                <span className="text-muted-foreground block text-center text-sm"> © {2026} Kavexa, All rights reserved</span>
            </div>
        </footer>
    )
}