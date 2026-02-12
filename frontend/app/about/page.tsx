export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-96 bg-gradient-to-br from-gray-900 to-gray-700 text-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-5xl font-bold mb-4">About JORA</h1>
                    <p className="text-xl text-gray-300">Crafting Luxury Since 2024</p>
                </div>
            </section>

            {/* Story Section */}
            <section className="container mx-auto px-4 py-20">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                    <p className="text-lg text-gray-700 mb-6">
                        JORA was born from a passion for creating timeless, luxury clothing that combines
                        traditional craftsmanship with modern design. Each piece is carefully crafted to
                        ensure the highest quality and attention to detail.
                    </p>
                    <p className="text-lg text-gray-700">
                        We believe in sustainable fashion that doesn&apos;t compromise on style. Our commitment
                        to excellence drives us to source the finest fabrics and work with skilled artisans
                        who share our vision.
                    </p>
                </div>
            </section>

            {/* Values Section */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-semibold mb-3">Quality</h3>
                            <p className="text-gray-600">
                                We never compromise on quality. Every piece undergoes rigorous quality checks.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-semibold mb-3">Sustainability</h3>
                            <p className="text-gray-600">
                                Committed to eco-friendly practices and sustainable fashion.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-20 h-20 mx-auto mb-4 bg-amber-600 rounded-full flex items-center justify-center">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-semibold mb-3">Craftsmanship</h3>
                            <p className="text-gray-600">
                                Working with skilled artisans to create exceptional pieces.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="container mx-auto px-4 py-20">
                <h2 className="text-4xl font-bold text-center mb-12">Our Team</h2>
                <p className="text-center text-gray-600 max-w-2xl mx-auto">
                    Behind JORA is a dedicated team of designers, craftspeople, and fashion enthusiasts
                    who are passionate about creating exceptional clothing that stands the test of time.
                </p>
            </section>
        </div>
    );
}
