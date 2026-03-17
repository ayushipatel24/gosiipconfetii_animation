import { motion } from 'motion/react';
import { ProductCard } from './ProductCard';
import { products } from '../data/products';

export const BestSellers = () => {
  const bestSellers = products.filter((product) => product.isBestSeller);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Bestsellers</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Our most coveted pieces, loved by fashion enthusiasts worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
