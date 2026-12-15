'use client'
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
 
type MobileMenuProps = {
    links: { href: string; label: string }[];
};

export default function MobileMenu({ links }: MobileMenuProps) {    
    const pathname = usePathname();
    const [openPath, setOpenPath] = useState<string | null>(null);
    const open = openPath === pathname;      // auto-closes when the page changes
    const close = () => setOpenPath(null);

    /* Close the menu with the Escape key */
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setOpenPath(null);
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open]);
 
    const bar = 'absolute left-0 h-0.5 w-7 bg-[#bc9845] transition-all duration-300';
 
    return (
        <div className='ml-auto mr-4 sm:mr-8 xl:hidden'>
            {/* Hamburger button, turns into an X when open */}
            <button
                type='button'
                onClick={() => setOpenPath(open ? null : pathname)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls='mobile-menu'
                className='flex h-11 w-11 items-center justify-center'
            >
                <span className='relative block h-5 w-7'>
                    <span className={`${bar} ${open ? 'top-[9px] rotate-45' : 'top-0'}`} />
                    <span className={`${bar} top-[9px] ${open ? 'opacity-0' : ''}`} />
                    <span className={`${bar} ${open ? 'top-[9px] -rotate-45' : 'top-[18px]'}`} />
                </span>
            </button>
 
            {/* Dropdown panel, sits directly under the header */}
            <div
                id='mobile-menu'
                className={`absolute left-0 top-full w-full border-b border-[#4c4c4c] bg-black transition-all duration-300 motion-reduce:transition-none
                ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}
            >
                <ul className='flex flex-col px-6 py-2 font-[Arial,Helvetica,sans-serif] text-xl font-bold'>
                    {links.map(({ href, label }) => (
                        <li key={href} className='border-b border-[#262626]'>
                            <Link href={href} onClick={close} className='block py-4 text-[#bc9845] hover:text-yellow-100'>
                                {label}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <Link href='/booking' onClick={close} className='block py-4 text-white hover:text-red-500'>
                            Book Now
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
}
 