import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Product } from '@/lib/supabase';
import { Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product & { image?: string };
  onAddToCart?: () => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square md:aspect-square bg-gray-100">
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-3 md:p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-sm md:text-lg mb-1 md:mb-2 hover:text-blue-600 transition-colors line-clamp-1 md:line-clamp-2">
            {product.title}
          </h3>
        </Link>
        <p className="text-lg md:text-2xl font-bold text-blue-600 mb-2 md:mb-3">
          Rs {product.price.toFixed(2)}
        </p>
        <Link to={`/product/${product.id}`} className="block">
          <Button className="w-full text-sm md:text-base py-1.5 md:py-2" variant="outline">
            <Eye className="mr-1 md:mr-2 h-3 w-3 md:h-4 md:w-4" />
            View
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}