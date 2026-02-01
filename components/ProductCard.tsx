interface Product {
  id: string;
  title: string;
  price: number;
  images: string[];
  location: string;
  condition: 'excellent' | 'good' | 'fair';
  category: string;
  seller: {
    id: string;
    name: string;
    rating: number;
    reviewCount: number;
  };
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="aspect-square bg-gray-200 flex items-center justify-center">
        <span className="text-6xl">🖥️</span>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 text-black">{product.title}</h3>
        <p className="text-2xl font-bold text-blue-600 mb-2">
          {product.price.toLocaleString('ru-RU')} ₽
        </p>
        <p className="text-gray-600 text-sm mb-2">📍 {product.location}</p>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <span>⭐</span>
          <span>{product.seller.rating}</span>
          <span className="text-gray-400">({product.seller.reviewCount})</span>
        </div>
      </div>
    </div>
  );
}