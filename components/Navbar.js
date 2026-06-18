import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <nav className ='h-16 bg-purple-600 flex justify-between px-3 items-center text-white'>
            <div className="logo font-bold text-lg text-3xl"><Link href="/"><li>Shortly</li></Link></div>
           <ul className='flex justify-center gap-4 items-center'>
            <Link href="/"><li>Home</li></Link>
            <Link href="/about"><li>About</li></Link>
            <Link href="/shorten"><li>Shorten</li></Link>
            <Link href="/contact"><li>Contact Us</li></Link>
            
           </ul>
        </nav>
    )
}

export default Navbar