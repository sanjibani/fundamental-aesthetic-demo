import Image from 'next/image';
import { ArrowRight, Sparkles, Shield, Clock } from 'lucide-react';

const treatments = [
    {
        id: 'hifu',
        title: 'HIFU Lifting & Tightening',
        description: 'Non-invasive focused ultrasound energy to lift and tighten the skin, stimulating collagen production for a firmer appearance.',
        icon: <Sparkles className="w-6 h-6" />,
    },
    {
        id: 'pigment',
        title: 'Pigment Laser',
        description: 'Targeted laser wavelengths to break down excess pigmentation, addressing sunspots and promoting an even, radiant skin tone.',
        icon: <Shield className="w-6 h-6" />,
    },
    {
        id: 'skinbooster',
        title: 'PDLLA SkinBooster',
        description: 'Enhances skin hydration, texture, and elasticity with PDLLA and HA injections, resulting in a rejuvenated appearance.',
        icon: <Clock className="w-6 h-6" />,
    },
    {
        id: 'mole',
        title: 'Precision Mole Removal',
        description: 'Safe and precise procedure to eliminate unwanted moles, ensuring a cosmetically improved and even skin tone.',
        icon: <Sparkles className="w-6 h-6" />,
    }
];

export default function Treatments() {
    return (
        <section id="treatments" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-8">

                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-brand-secondary font-medium tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-brand-text mb-6">Signature Treatments</h2>
                    <p className="text-gray-600 text-lg font-light leading-relaxed">
                        We offer a comprehensive array of personalised treatments tailored to meet your individual cosmetic enhancement and rejuvenation needs.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 items-center">

                    {/* Featured Image Side */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="relative aspect-[4/5] rounded-tl-[80px] rounded-br-[80px] overflow-hidden shadow-2xl">
                            <Image
                                src="/images/hifu_treatment.png"
                                alt="Flawless aesthetic treatment result"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-text/40 to-transparent" />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 border-2 border-brand-accent rounded-tl-[80px] rounded-br-[80px] -z-10" />
                    </div>

                    {/* Treatment Cards Grid */}
                    <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {treatments.map((treatment) => (
                            <div
                                key={treatment.id}
                                className="group p-8 bg-brand-surface border border-brand-accent/20 rounded-sm hover:shadow-xl hover:bg-white hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-primary mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    {treatment.icon}
                                </div>
                                <h3 className="text-xl font-serif font-medium text-brand-text mb-3">{treatment.title}</h3>
                                <p className="text-gray-600 font-light text-sm leading-relaxed mb-6">
                                    {treatment.description}
                                </p>
                                <a href={`#${treatment.id}`} className="inline-flex items-center text-brand-primary font-medium text-sm group-hover:text-brand-secondary transition-colors">
                                    Learn More <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
