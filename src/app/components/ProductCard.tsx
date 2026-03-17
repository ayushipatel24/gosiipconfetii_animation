import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../types/product';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-[3/4] mb-4">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {product.isBestSeller && (
          <div className="absolute top-4 left-4 bg-black text-white text-xs px-3 py-1 rounded-full">
            Bestseller
          </div>
        )}

        <motion.button
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gray-100"
        >
          <ShoppingCart className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="space-y-1">
        <p className="text-sm text-gray-500">{product.category}</p>
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-lg">₹{product.price.toLocaleString('en-IN')}</p>
      </div>
    </motion.div>
  );
};
