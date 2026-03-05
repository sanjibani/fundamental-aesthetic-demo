import Image from 'next/image';
import { Award, Heart, ShieldCheck } from 'lucide-react';

export default function DoctorProfile() {
    return (
        <section id="about" className="py-24 bg-brand-surface relative overflow-hidden">

            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Content Side */}
                    <div className="w-full lg:w-1/2 order-2 lg:order-1">
                        <span className="text-brand-secondary font-medium tracking-widest uppercase text-sm mb-4 block">Meet The Expert</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-brand-text mb-6">Dr. Sy Li Lin</h2>

                        <p className="text-gray-700 font-light text-lg leading-relaxed mb-6">
                            Leading Fundamental Aesthetic Medical Clinic, Dr. Sy Li Lin is an experienced and board-certified aesthetic physician with a decade of expertise in delivering personalized, evidence-based treatments.
                        </p>

                        <p className="text-gray-600 font-light leading-relaxed mb-10">
                            With a background spanning various medical disciplines and unique insights from her beauty pageant experience, she ensures that every patient's aesthetic goals are met with artistic precision and meticulous care.
                        </p>

                        {/* Authority Metrics */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                            <div className="flex bg-white p-4 rounded-sm border border-brand-accent/20 shadow-sm items-start gap-4">
                                <div className="bg-brand-surface p-2 rounded-full text-brand-primary">
                                    <Heart className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-2xl text-brand-text">500,000+</h4>
                                    <p className="text-sm font-medium text-brand-secondary uppercase tracking-widest mt-1">Lasers Performed</p>
                                </div>
                            </div>
                            <div className="flex bg-white p-4 rounded-sm border border-brand-accent/20 shadow-sm items-start gap-4">
                                <div className="bg-brand-surface p-2 rounded-full text-brand-primary">
                                    <Award className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-2xl text-brand-text">50,000+</h4>
                                    <p className="text-sm font-medium text-brand-secondary uppercase tracking-widest mt-1">Injectables</p>
                                </div>
                            </div>
                            <div className="flex bg-white p-4 rounded-sm border border-brand-accent/20 shadow-sm items-start gap-4 sm:col-span-2">
                                <div className="bg-brand-surface p-2 rounded-full text-brand-primary">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-xl text-brand-text">27 Years Combined Experience</h4>
                                    <p className="text-sm font-light text-gray-600 mt-1">Trust in her expertise to make you feel ravishing and charming.</p>
                                </div>
                            </div>
                        </div>

                        <a href="#contact" className="inline-block border-b-2 border-brand-primary text-brand-primary font-medium pb-1 hover:text-brand-text hover:border-brand-text transition-colors">
                            Read Full Biography
                        </a>
                    </div>

                    {/* Image Side */}
                    <div className="w-full lg:w-1/2 order-1 lg:order-2 flex justify-center lg:justify-end">
                        <div className="relative w-full max-w-md">
                            <div className="relative aspect-[3/4] rounded-t-full shadow-2xl overflow-hidden border-4 border-white">
                                <Image
                                    src="/images/doctor_portrait.png"
                                    alt="Dr. Sy Li Lin - Aesthetic Doctor"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Floating Element */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-sm shadow-xl border border-brand-accent/10 max-w-[200px]">
                                <p className="font-serif italic text-brand-text text-lg">"Customised solutions for every individual."</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
