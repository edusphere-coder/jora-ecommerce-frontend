'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const collections = [
    {
        title: 'The Gentleman',
        subtitle: 'Bespoke Tailoring',
        description: 'Precision-cut suits and formal wear for the modern man.',
        image: '/mens-collection.png',
        link: '/shop?category=men',
    },
    {
        title: 'The Ethereal',
        subtitle: 'Silk & Grace',
        description: 'Elegant evening wear and structured silhouettes for women.',
        image: '/womens-collection.png',
        link: '/shop?category=women',
    },
    {
        title: 'Timeless Accents',
        subtitle: 'Luxury Accessories',
        description: 'The finishing touch. Handcrafted leather and fine horology.',
        image: '/accessories-collection.png',
        link: '/shop?category=accessories',
    }
];

export default function CollectionsPage() {
    return (
        <div className="bg-white">
            {/* Header */}
            <section className="py-20 bg-gray-50 text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter uppercase">Collections</h1>
                <p className="text-gray-600 max-w-2xl mx-auto font-light text-lg">
                    Explore the curated world of JORA. From bespoke tailoring to artisanal accessories.
                </p>
            </section>

            {/* Collections List */}
            <section className="py-20 space-y-32">
                {collections.map((collection, index) => (
                    <div key={collection.title} className="container mx-auto px-4">
                        <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 lg:gap-24`}>
                            <div className="w-full md:w-1/2 overflow-hidden rounded-lg">
                                <div className="relative h-[600px] group">
                                    <Image
                                        src={collection.image}
                                        alt={collection.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 space-y-6">
                                <span className="text-amber-700 font-semibold tracking-widest uppercase text-sm">{collection.subtitle}</span>
                                <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{collection.title}</h2>
                                <p className="text-gray-600 text-lg font-light leading-relaxed">
                                    {collection.description}
                                </p>
                                <div className="pt-4">
                                    <Link href={collection.link}>
                                        <Button variant="luxury" size="lg">Discover the Collection</Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* Seasonal Teaser */}
            <section className="bg-black text-white py-24 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 italic">&ldquo;Style is a way to say who you are without having to speak.&rdquo;</h2>
                    <Link href="/lookbook">
                        <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                            View Seasonal Lookbook
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
