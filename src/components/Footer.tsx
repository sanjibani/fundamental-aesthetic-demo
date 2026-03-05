import Link from 'next/link';
import { Mail, MapPin, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="contact" className="bg-[#1a1512] text-white pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Col */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex flex-col mb-6">
                            <span className="font-serif text-2xl font-semibold tracking-tight text-brand-accent">Fundamental Aesthetic</span>
                            <span className="text-xs uppercase tracking-widest text-gray-400 mt-0.5">Medical Clinic</span>
                        </Link>
                        <p className="text-gray-400 font-light text-sm leading-relaxed mb-6">
                            Where expertise meets elegance. Providing safe, personalized, and effective aesthetic treatments in the heart of Singapore.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg text-brand-surface mb-6 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-brand-primary" />
                        </h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Home</Link></li>
                            <li><Link href="#treatments" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Treatments</Link></li>
                            <li><Link href="#conditions" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Conditions We Treat</Link></li>
                            <li><Link href="#about" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">About Dr. Sy Li Lin</Link></li>
                            <li><Link href="#" className="text-gray-400 hover:text-brand-accent transition-colors text-sm">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-serif text-lg text-brand-surface mb-6 relative inline-block">
                            Contact Us
                            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-brand-primary" />
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                                <span>304 Orchard Road, #05-29, Singapore 238863<br />(Lucky Plaza)</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Phone className="w-5 h-5 text-brand-accent shrink-0" />
                                <span>+65 8368 5739</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <MessageCircle className="w-5 h-5 text-brand-accent shrink-0" />
                                <a href="https://wa.me/6583685739" className="hover:text-brand-accent transition-colors">WhatsApp Us</a>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Mail className="w-5 h-5 text-brand-accent shrink-0" />
                                {/* Note: Keeping original email as requested by user */}
                                <a href="mailto:fundamentalmedical23@gmail.com" className="hover:text-brand-accent transition-colors">fundamentalmedical23@gmail.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h4 className="font-serif text-lg text-brand-surface mb-6 relative inline-block">
                            Opening Hours
                            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-brand-primary" />
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex justify-between text-gray-400 text-sm border-b border-gray-800 pb-2">
                                <span>Mon - Fri</span>
                                <span>10:30 AM - 8:00 PM</span>
                            </li>
                            <li className="flex justify-between text-gray-400 text-sm border-b border-gray-800 pb-2">
                                <span>Saturday</span>
                                <span>10:30 AM - 6:00 PM</span>
                            </li>
                            <li className="flex justify-between text-gray-400 text-sm pb-2">
                                <span>Sunday & PH</span>
                                <span>Closed</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright Bar */}
                <div className="pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">
                        &copy; {new Date().getFullYear()} Fundamental Aesthetic Medical Clinic. All rights reserved.
                    </p>
                    <div className="flex space-x-6">
                        <Link href="#" className="text-gray-500 hover:text-brand-accent text-xs transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-gray-500 hover:text-brand-accent text-xs transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
