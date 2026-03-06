'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isSolidBg = isScrolled || isMobileMenuOpen;

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isSolidBg ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 md:px-8">
                {/* Top Info Bar (Only visible on desktop or when not scrolled) */}
                <div className={`hidden lg:flex justify-end items-center space-x-6 text-sm mb-2 transition-opacity duration-300 ${isScrolled ? 'opacity-0 h-0 overflow-hidden mb-0' : 'opacity-100 text-gray-200'}`}>
                    <div className="flex items-center space-x-2">
                        <Phone size={14} />
                        <span>+65 8368 5739</span>
                    </div>
                    <a href="https://wa.me/6583685739" className="flex items-center space-x-2 text-white hover:text-gray-200 transition-colors">
                        <MessageCircle size={14} />
                        <span>WhatsApp Us</span>
                    </a>
                    <span>304 Orchard Road, #05-29, Singapore 238863</span>
                </div>

                {/* Main Navigation */}
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex flex-col z-10 relative">
                        <span className={`font-serif text-2xl font-semibold tracking-tight transition-colors duration-300 ${isSolidBg ? 'text-brand-primary' : 'text-white'}`}>Fundamental Aesthetic</span>
                        <span className={`text-xs uppercase tracking-widest mt-0.5 transition-colors duration-300 ${isSolidBg ? 'text-brand-secondary' : 'text-gray-200'}`}>Medical Clinic</span>
                    </Link>

                    {/* Desktop Menu */}
                    <nav className="hidden lg:flex items-center space-x-8 z-10 relative">
                        <Link href="/" className={`font-medium transition-colors text-sm uppercase tracking-wide ${isSolidBg ? 'text-brand-text hover:text-brand-primary' : 'text-gray-100 hover:text-white'}`}>Home</Link>
                        <div className="relative group cursor-pointer">
                            <span className={`font-medium transition-colors text-sm uppercase tracking-wide flex items-center ${isSolidBg ? 'text-brand-text hover:text-brand-primary' : 'text-gray-100 hover:text-white'}`}>
                                Treatments
                            </span>
                        </div>
                        <Link href="#conditions" className={`font-medium transition-colors text-sm uppercase tracking-wide ${isSolidBg ? 'text-brand-text hover:text-brand-primary' : 'text-gray-100 hover:text-white'}`}>Conditions</Link>
                        <Link href="#about" className={`font-medium transition-colors text-sm uppercase tracking-wide ${isSolidBg ? 'text-brand-text hover:text-brand-primary' : 'text-gray-100 hover:text-white'}`}>About Us</Link>
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden lg:block">
                        <Link href="/book-consultation" className="bg-brand-primary hover:bg-brand-primary/90 text-white px-6 py-2.5 rounded-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-md">
                            Book Consultation
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className={`lg:hidden z-10 relative transition-colors duration-300 ${isSolidBg ? 'text-brand-primary' : 'text-white'}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
                    <Link href="/" className="text-brand-text py-2 border-b border-gray-50 flex justify-between items-center">Home</Link>
                    <Link href="#treatments" className="text-brand-text py-2 border-b border-gray-50 flex justify-between items-center">Treatments</Link>
                    <Link href="#conditions" className="text-brand-text py-2 border-b border-gray-50 flex justify-between items-center">Conditions</Link>
                    <Link href="#about" className="text-brand-text py-2 border-b border-gray-50 flex justify-between items-center">About Us</Link>
                    <Link href="/book-consultation" className="bg-brand-primary text-white text-center py-3 rounded-sm font-medium mt-4">
                        Book Consultation
                    </Link>
                </div>
            )}
        </header>
    );
}
