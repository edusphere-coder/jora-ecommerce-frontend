import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-white overflow-hidden">
        <Image
          src="/hero-banner.png"
          alt="JORA Luxury Banner"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            JORA
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light">
            Where Luxury Meets Craftsmanship
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/shop">
              <Button variant="luxury" size="lg">
                Shop Collection
              </Button>
            </Link>
            <Link href="/lookbook">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black">
                View Lookbook
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative h-[500px] overflow-hidden rounded-lg cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
              <Image
                src="/mens-collection.png"
                alt="Men's Luxury"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <h3 className="text-white text-3xl font-bold mb-2">The Gentleman</h3>
                <p className="text-gray-200 mb-4 font-light">Bespoke tailoring and premium wool.</p>
                <Button variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-black">
                  Explore Men
                </Button>
              </div>
            </div>

            <div className="group relative h-[500px] overflow-hidden rounded-lg cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
              <Image
                src="/womens-collection.png"
                alt="Women's Luxury"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                <h3 className="text-white text-3xl font-bold mb-2">The Ethereal</h3>
                <p className="text-gray-200 mb-4 font-light">Silk drapes and timeless elegance.</p>
                <Button variant="outline" size="sm" className="border-white text-white hover:bg-white hover:text-black">
                  Explore Women
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Promise */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">Crafted with the finest fabrics and attention to detail</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Free shipping on orders above ₹1000</p>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600">30-day hassle-free return policy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="text-gray-400 mb-8">Subscribe to get exclusive offers and updates</p>
          <div className="flex gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            <Button variant="luxury">Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
