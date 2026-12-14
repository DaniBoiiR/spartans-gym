/* Global Header Component */
'use client'
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
 
/* Mobile optimization */
import MobileMenu from './MobileMenu';
 
/* Map for links */
const links = [
    {href: '/about-us', label: 'About Us' },
    {href: '/programs', label: 'Programs' },
    {href: '/coaches', label: 'Our Team' },
    {href: '/contact', label: 'Contact Us' },
];
 
export default function Header(){
    /* Style variable for fade animation */
    const linkStyle = 'text-[#bc9845] transition-colors duration-300 ease-in-out hover:text-yellow-100'
    const pathname = usePathname();
 
    return(
        /**
         * Header which stretches accross full screen
         * Nav: Flexbox Row Navigation bar, Vertically alligns items (Centers Links - 1rem/p4 Padding)
         * ul: Unordered list of links to other web pages (li = list item)
         * */
        <header className='sticky top-0 z-50 w-full bg-black border-b-[0.5px] border-[#4c4c4c]'>
            <nav className='mx-auto flex items-center justify-between'>
                <div className="group relative aspect-[5/1] w-[calc(100%-4rem)] max-w-[400px] shrink-0 overflow-hidden sm:h-24 sm:w-auto sm:max-w-none md:h-30">                    {/* Background wings: placed by the middle of the artwork */}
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
 
                {/* Desktop links */}
                <ul className='hidden xl:flex items-center whitespace-nowrap mr-8 2xl:mr-20 gap-6 2xl:gap-14 font-[Arial,Helvetica,sans-serif] text-xl font-bold'>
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
 
                {/* Mobile and tablet menu. The key closes it whenever the page changes */}
                <MobileMenu key={pathname} links={links} />
            </nav>
        </header>
    )
}
 