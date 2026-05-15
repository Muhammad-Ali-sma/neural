'use client';
import { navLinks } from '@/lib/constants'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import Button from './button'
import clsx from 'clsx'
import { usePathname } from 'next/navigation'
import { RiCloseFill, RiMenu3Fill } from 'react-icons/ri';

const Navbar = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false)

    return (
        <header className='flex items-center justify-between px-5 md:px-10 lg:px-24 py-6 lg:py-9 gap-5 relative'>
            <Image src={'/svgs/logo.svg'} width={120} height={120} alt='Neural Logo' className='object-contain min-w-24 lg:min-w-28' />
            {/* Desktop Nav */}
            <nav className='rounded-sm p-2 bg-white/5 hidden lg:flex items-center gap-[5.27px]'>
                {navLinks.map(item => (
                    <Link
                        key={item.name}
                        className={
                            clsx(
                                "text-white px-4 py-1.5 hover:bg-white/5",
                                pathname === item.href && "rounded-xs bg-white/5"
                            )
                        }
                        href={item.href}
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>
            {/* Desktop Button */}
            <Button
                title='View Products'
                className='hidden lg:flex pr-1.5 !py-1.5'
                icon={<div className='bg-white rounded-2xs flex items-center justify-center px-1 py-2'>
                    <Image src={'/svgs/dot-matrix.svg'} width={25} height={25} alt='Matrix' className='object-contain min-w-6' />
                </div>}
            />
            <Button
                className='lg:hidden text-white'
                onClick={() => setOpen(prev => !prev)}
                aria-label='Toggle menu'
                icon={open ? <RiCloseFill size={20} /> : <RiMenu3Fill size={20} />}
            />

            {/* Mobile Menu */}
            <div
                className={
                    clsx(
                        'lg:hidden absolute top-full left-0 w-full px-5 bg-black transition-all duration-300 ease-out',
                        open
                            ? 'opacity-100 translate-y-0 pointer-events-auto'
                            : 'opacity-0 -translate-y-4 pointer-events-none'
                    )
                }
            >
                <div className='rounded-sm p-3 flex flex-col gap-2 z-50 '>
                    {navLinks.map(item => (
                        <Link
                            key={item.name}
                            className={clsx(
                                "text-white px-4 py-2 hover:bg-white/5",
                                pathname === item.href && "rounded-xs bg-white/5"
                            )}
                            href={item.href}
                        >
                            {item.name}
                        </Link>
                    ))}

                    <Button
                        title='View Products'
                        className='pr-1.5 !py-1.5 mt-2 w-fit mx-auto'
                        icon={
                            <div className='bg-white rounded-2xs flex items-center justify-center px-1 py-2'>
                                <Image
                                    src={'/svgs/dot-matrix.svg'}
                                    width={25}
                                    height={25}
                                    alt='Matrix'
                                    className='object-contain min-w-6'
                                />
                            </div>
                        }
                    />
                </div>
            </div>
        </header>
    )
}

export default Navbar