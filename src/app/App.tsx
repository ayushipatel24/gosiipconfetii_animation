import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Collections } from './components/Collections';
import { BestSellers } from './components/BestSellers';
import { Cart } from './components/Cart';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero/>
          <Collections />
          <BestSellers />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}
