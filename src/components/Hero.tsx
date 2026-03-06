import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden pt-28 md:pt-32">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/clinic_hero_bg.png"
                    alt="Luxurious Aesthetic Clinic"
                    fill
                    className="object-cover object-center"
                    priority
                />
                {/* Elegant Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-text/80 to-brand-text/30 mix-blend-multiply" />
            </div>

            {/* Content */}
            <div className="container relative z-10 mx-auto px-4 md:px-8 text-center md:text-left">
                <div className="max-w-2xl">
                    <span className="inline-block py-1 px-3 rounded-full bg-brand-primary/20 backdrop-blur-sm border border-brand-accent/30 text-brand-surface text-sm font-medium tracking-wide uppercase mb-6 slide-up fade-in">
                        Singapore's Premier Aesthetic Clinic
                    </span>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white leading-tight mb-6 slide-up-delay-1 fade-in">
                        Rediscover Your Glow <br />
                        <span className="text-brand-accent italic font-light">Where Expertise Meets Elegance</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 mb-10 font-light leading-relaxed max-w-xl mx-auto md:mx-0 slide-up-delay-2 fade-in">
                        Specialising in pigmentation treatment, anti-aging solutions, and effective acne reduction tailored to your unique skin.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start slide-up-delay-3 fade-in">
                        <Link
                            href="/book-consultation"
                            className="bg-brand-primary hover:bg-white text-white hover:text-brand-text px-8 py-4 rounded-sm font-medium transition-all duration-300 tracking-wide shadow-lg border border-transparent hover:border-white"
                        >
                            Book Your Consultation
                        </Link>
                        <Link
                            href="#treatments"
                            className="bg-transparent hover:bg-white/10 text-white border border-white/50 hover:border-white px-8 py-4 rounded-sm font-medium transition-all duration-300 tracking-wide"
                        >
                            Explore Treatments
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
