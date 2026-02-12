'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { formatPrice, calculateDiscountedPrice } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const finalPrice = calculateDiscountedPrice(product.base_price, product.discount_percentage);
    const mainImage = product.variants[0]?.images?.[0] || '/placeholder-product.jpg';

    return (
        <Link href={`/product/${product.slug}`}>
            <Card className="group cursor-pointer overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    <Image
                        src={mainImage}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {product.discount_percentage > 0 && (
                        <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            -{product.discount_percentage}%
                        </div>
                    )}
                </div>
                <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-1 line-clamp-1">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-bold">{formatPrice(finalPrice)}</span>
                        {product.discount_percentage > 0 && (
                            <span className="text-sm text-gray-500 line-through">
                                {formatPrice(product.base_price)}
                            </span>
                        )}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
