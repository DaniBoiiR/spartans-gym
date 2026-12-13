/* Global Header Component */ 
import Link from 'next/link';

export default function Header(){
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
        <header className='w-full bg-black'> 
            <nav className='mx-auto flex items-center justify-between py-5 px-12'> 
                <Link href='/' className='text-xl font-bold'>
                    Logo
                </Link>  

                <ul className='flex items-center mr-8 gap-12 text-amber-400 '>
                    <li>
                        <Link href='/' className='hover:text-yellow-200'>
                            Home
                        </Link>
                    </li>
                    
                    <li>
                        <Link href='/about-us' className='hover:text-yellow-200'>
                            About Us
                        </Link>
                    </li>
                    
                    <li>
                        <Link href='/programs' className='hover:text-yellow-200'>
                            Programs
                        </Link>
                    </li>

                    <li>
                        <Link href='/coaches' className='hover:text-yellow-200'>
                            Our Team
                        </Link>
                    </li>

                    <li>
                        <Link href='/contact' className='hover:text-yellow-200'>
                            Contact Us
                        </Link>
                    </li>

                    <li>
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