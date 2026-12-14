'use client';
import Link from 'next/link';

export default function Footer(){ 
    const linkStyle = 'text-[#bc9845] transition-colors duration-300 ease-in-out hover:text-yellow-100';
    const links = [
        { href: '/about-us', label: 'About Us' },
        { href: '/programs', label: 'Programs' },
        { href: '/coaches', label: 'Our Team' },
        { href: '/contact', label: 'Contact Us' },
    ];

    return (
        <footer className="w-full bg-black border-t-[0.5px] border-[#4c4c4c]">
            <div className="mx-auto flex flex-col items-center justify-between gap-6 p-8 md:flex-row">

                {/* Copyright */}
                <span className="text-sm font-medium text-white/70 font-[Arial,Helvetica,sans-serif]">
                    © 2026{' '}
                    <Link href="/" className={linkStyle}>
                        Spartans MMA
                    </Link>
                    . All Rights Reserved.
                </span>

                {/* Navigation Links */}
                <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-10 font-[Arial,Helvetica,sans-serif] text-sm font-bold">
                    {links.map(({ href, label }) => (
                        <li key={href}>
                            <Link
                                href={href}
                                className={`
                                    group relative inline-block ${linkStyle}
                                `}
                            >
                                {label}
                                <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
                            </Link>
                        </li>
                    ))}

                    {/* Booking Link */}
                    <li className="ml-2">
                        <Link
                            href="/booking"
                            className="group relative inline-block text-white transition-colors duration-300 hover:text-yellow-100"
                        >
                            Book Now
                            <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
                        </Link>
                    </li>
                </ul>

            </div>
        </footer>
    );
}