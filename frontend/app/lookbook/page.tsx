'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

const editorials = [
    {
        title: 'Sartorial Summer',
        season: 'SS 2024',
        image: '/lookbook-summer.png',
        quote: 'The art of effortless elegance under the Mediterranean sun.',
        details: 'Light linens, breathable silks, and the golden hues of summer.'
    },
    {
        title: 'Urban Winter',
        season: 'AW 2024',
        image: '/lookbook-winter.png',
        quote: 'Structured warmth for the modern metropolis.',
        details: 'Premium cashmere, heavy-weight wool, and architectural silhouettes.'
    }
];

export default function LookbookPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="h-[60vh] relative flex items-center justify-center text-white">
                <div className="absolute inset-0 bg-black z-0">
                    <Image
                        src="/hero-banner.png"
                        alt="Lookbook Hero"
                        fill
                        className="object-cover opacity-60 grayscale"
                    />
                </div>
                <div className="relative z-10 text-center space-y-4">
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase italic">Lookbook</h1>
                    <p className="tracking-[0.3em] font-light text-lg">THE JORA EDITORIALS</p>
                </div>
            </section>

            {/* Editorial Sections */}
            <section className="py-20">
                {editorials.map((story, index) => (
                    <div key={story.title} className="mb-32">
                        <div className="container mx-auto px-4">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                                {/* Text Side */}
                                <div className={`lg:col-span-5 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'} space-y-8`}>
                                    <div className="space-y-4">
                                        <span className="text-amber-700 font-medium tracking-widest">{story.season}</span>
                                        <h2 className="text-5xl font-bold tracking-tight">{story.title}</h2>
                                    </div>

                                    <p className="text-2xl italic font-serif text-gray-700 leading-relaxed">
                                        &ldquo;{story.quote}&rdquo;
                                    </p>

                                    <div className="h-px w-24 bg-amber-700"></div>

                                    <p className="text-gray-600 font-light text-lg">
                                        {story.details}
                                    </p>

                                    <Button variant="outline" className="mt-8">View Full Story</Button>
                                </div>

                                {/* Image Side */}
                                <div className={`lg:col-span-7 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                                    <div className="relative h-[800px] overflow-hidden rounded-sm shadow-2xl">
                                        <Image
                                            src={story.image}
                                            alt={story.title}
                                            fill
                                            className="object-cover hover:scale-105 transition-transform duration-1000"
                                        />
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Footer Teaser */}
            <section className="bg-gray-50 py-20 text-center">
                <div className="max-w-xl mx-auto px-4 space-y-6">
                    <h3 className="text-2xl font-bold">Stay Inspired</h3>
                    <p className="text-gray-600 font-light">
                        New editorials released every season. Sign up to our newsletter for early access to lookbooks.
                    </p>
                    <div className="pt-4 flex justify-center gap-4">
                        <input
                            type="text"
                            placeholder="Email address"
                            className="bg-transparent border-b border-black py-2 px-4 focus:outline-none w-64"
                        />
                        <Button variant="luxury">Subscribe</Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
