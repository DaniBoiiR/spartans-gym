/* Global Header Component */ 
'use client'
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Header(){
    /* Style variable for fade animation */
    const linkStyle = 'text-[#bc9845] transition-colors duration-300 ease-in-out hover:text-yellow-100'

    /* Map for links */
    const pathname = usePathname();
    const links = [
        {href: '/about-us', label: 'About Us' },
        {href: '/programs', label: 'Programs' },
        {href: '/coaches', label: 'Our Team' },
        {href: '/contact', label: 'Contact Us' },
    ];

    return(
        /**
         * Header which stretches accross full screen
         * Nav: Flexbox Row Navigation bar, Vertically alligns items (Centers Links - 1rem/p4 Padding)
         * ul: Unordered list of links to other web pages (li = list item)
         * Underline Transition: 
         *  - group & relative (on <Link>): relative keeps the underline anchored directly beneath "Book Now", while group lets the inner <span> react whenever you hover over the parent link.
         *  - h-0.5 bg-red-500 (on <span>): Creates a 2px tall red line.
         *  - -bottom-1: Places the line 4px below the text (matching underline-offset-4).
         *  - w-0 group-hover:w-full: Starts the line at zero width and expands it to full width on hover.
         *  - transition-all duration-300: Animates the expansion smoothly over 300ms.
         * */
        <header className='w-full bg-black border-b-[0.5px] border-[#4c4c4c]'> 
            <nav className='mx-auto flex items-center justify-between'> 
                <div className="group relative h-24 aspect-[5/1] shrink-0 overflow-hidden">
                    {/* Background wings: placed by the middle of the artwork */}
                    <Image
                        src="/spartans mma wing crop logo white eagle.svg"
                        alt=""
                        width={500}
                        height={500}
                        priority
                        className="pointer-events-none absolute left-[32%] top-[65%] h-auto w-[135%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-30 
                        origin-center transition duration-700 ease-out group-hover:opacity-40 motion-safe:group-hover:scale-110"
                    />

                    {/* Main eagle: placed by where its head is */}
                    <Link href="/" aria-label="Spartans MMA home" className="absolute inset-0 z-10">
                        <Image
                            src="/spartans mma full logo white eagle.svg"
                            alt="Spartans MMA Logo"
                            width={500}
                            height={500}
                            priority
                            className="absolute left-[32%] top-[55%] h-auto w-[68%] max-w-none -translate-x-1/2 translate-y-[calc(var(--head-y)*-1)] [--head-y:50%]
                            origin-[50%_var(--head-y)] transition duration-500 ease-out motion-safe:group-hover:scale-105"
                        />
                    </Link>
                </div>

                <ul className='flex items-center mr-10 gap-14 font-[Arial,Helvetica,sans-serif] text-xl font-bold'>
                    {links.map(({href, label}) => (
                        <li key={href}>
                        <Link href={href} className={linkStyle}>{label}</Link>
                        </li>
                    ))}

                    <li className="ml-6">
                        <Link href='/booking' className='group relative inline-block -mt-1 text-xl font-bold text-white transition-colors duration-300'>
                            Book Now
                            <span className='absolute left-0 -bottom-1 h-0.5 w-0 bg-red-500 transition-all duration-300 group-hover:w-full'></span>
                        </Link>
                    </li>
                </ul>
            </nav>
        </header> 
    )
}