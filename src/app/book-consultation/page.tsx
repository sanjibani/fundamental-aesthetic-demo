import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
    title: 'Book Consultation | Fundamental Aesthetic Medical Clinic',
    description: 'Schedule your personalised consultation at Singapore\'s premier aesthetic clinic. We offer tailored treatments for pigmentation, anti-aging, and acne.',
};

export default function BookConsultation() {
    return (
        <div className="min-h-screen bg-[#fcfaf9] flex flex-col pt-24 pb-12">
            <div className="container mx-auto px-4 md:px-8 max-w-4xl flex-grow flex flex-col justify-center">
                {/* Back Link */}
                <div className="mb-8 slide-up fade-in">
                    <Link href="/" className="inline-flex items-center text-brand-text/70 hover:text-brand-primary transition-colors text-sm font-medium">
                        <ArrowLeft size={16} className="mr-2" />
                        Back to Home
                    </Link>
                </div>

                <div className="bg-white rounded-lg shadow-xl overflow-hidden flex flex-col md:flex-row slide-up-delay-1 fade-in border border-gray-100">
                    {/* Left Column (Info) */}
                    <div className="md:w-2/5 bg-brand-primary text-white p-10 flex flex-col justify-between relative overflow-hidden">
                        {/* Decorative background element */}
                        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 rounded-full bg-white/5 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-48 h-48 rounded-full bg-brand-accent/20 blur-2xl"></div>

                        <div className="relative z-10">
                            <h2 className="font-serif text-3xl mb-4">Let's Discuss Your aesthetic Goals</h2>
                            <p className="font-light text-white/80 leading-relaxed mb-8">
                                Schedule a consultation with Dr. Sy Li Lin to receive a personalised assessment and bespoke treatment plan tailored exclusively for your skin.
                            </p>
                        </div>

                        <div className="relative z-10 space-y-6 text-sm">
                            <div>
                                <h3 className="font-medium text-brand-accent mb-1 uppercase tracking-wider text-xs">Clinic Location</h3>
                                <p className="text-white/90">304 Orchard Road, #05-29</p>
                                <p className="text-white/90">Lucky Plaza, Singapore 238863</p>
                            </div>
                            <div>
                                <h3 className="font-medium text-brand-accent mb-1 uppercase tracking-wider text-xs">Opening Hours</h3>
                                <p className="text-white/90">Mon - Fri: 10:30 AM - 8:00 PM</p>
                                <p className="text-white/90">Saturday: 10:30 AM - 6:00 PM</p>
                                <p className="text-white/90">Sunday & PH: Closed</p>
                            </div>
                            <div>
                                <h3 className="font-medium text-brand-accent mb-1 uppercase tracking-wider text-xs">Direct Contact</h3>
                                <p className="text-white/90">+65 8368 5739</p>
                                <p className="text-white/90">fundamentalmedical23@gmail.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Form) */}
                    <div className="md:w-3/5 p-10">
                        <h1 className="text-3xl font-serif text-brand-text mb-2">Book Your Visit</h1>
                        <p className="text-gray-500 text-sm mb-8">Fill out the form below and our team will get back to you to confirm your appointment slot.</p>

                        <form className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="space-y-1">
                                    <label htmlFor="firstName" className="block text-xs font-medium text-gray-700 uppercase tracking-wide">First Name</label>
                                    <input type="text" id="firstName" name="firstName" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text" required />
                                </div>
                                <div className="space-y-1">
                                    <label htmlFor="lastName" className="block text-xs font-medium text-gray-700 uppercase tracking-wide">Last Name</label>
                                    <input type="text" id="lastName" name="lastName" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text" required />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="email" className="block text-xs font-medium text-gray-700 uppercase tracking-wide">Email Address</label>
                                <input type="email" id="email" name="email" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text" required />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="phone" className="block text-xs font-medium text-gray-700 uppercase tracking-wide">Phone Number / WhatsApp</label>
                                <input type="tel" id="phone" name="phone" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text" required />
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="interest" className="block text-xs font-medium text-gray-700 uppercase tracking-wide">Primary Interest</label>
                                <select id="interest" name="interest" className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text bg-white">
                                    <option value="" disabled defaultValue="">Select a treatment area</option>
                                    <option value="pigmentation">Pigmentation & Sun Spots</option>
                                    <option value="anti-aging">Anti-Aging & Wrinkles</option>
                                    <option value="acne">Acne & Scarring</option>
                                    <option value="hifu">HIFU Lifting</option>
                                    <option value="injectables">SkinBoosters / Injectables</option>
                                    <option value="other">Other / General Consultation</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label htmlFor="message" className="block text-xs font-medium text-gray-700 uppercase tracking-wide">Preferred Time or Additional Notes</label>
                                <textarea id="message" name="message" rows={3} className="w-full border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-brand-primary transition-colors text-brand-text resize-none"></textarea>
                            </div>

                            <button type="button" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white py-4 rounded-sm font-medium transition-all duration-300 mt-4 shadow-md tracking-wide uppercase text-sm group flex justify-center items-center">
                                Submit Request
                                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
