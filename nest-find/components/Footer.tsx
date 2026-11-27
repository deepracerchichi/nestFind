import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className='flex bg-background'>
        <section className="flex flex-col md:flex-row justify-between items-center text-center gap-4 py-10 px-5 md:px-14 w-full max-w-7xl mx-auto">

            <div className="">
                <Link href="/" className="flex shrink-0">
                    <Image src="/navLogo.png" alt="logo" width={80} height={32} className="h-12 w-auto"/>
                </Link>

            </div>

            <div className="">

                <p className="">
                    &copy; {new Date().getFullYear()} nestFind. All rights reserved.
                </p>

            </div>

            <div className="">
                <div className="flex flex-wrap justify-center gap-x-6 md:flex-col md:gap-0">
                    <Link href="/listings" className="text-lg text-muted-foreground hover:text-foreground py-2">
                        Listings
                    </Link>

                    <Link href="/login" className="text-lg text-muted-foreground hover:text-foreground py-2">
                        Login
                    </Link>

                    <Link href="/register" className="text-lg text-muted-foreground hover:text-foreground py-2">
                        Sign Up
                    </Link>
                </div>

            </div>
        </section>
        
    </footer>
  )
}

export default Footer