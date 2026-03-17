import { Instagram, Facebook, Twitter,MessageCircle } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-serif mb-4">GOSSIP CONFETTI</h3>
            <p className="text-gray-400 max-w-md">
              Redefining luxury fashion with timeless designs and impeccable craftsmanship.
              Each piece tells a story of elegance and sophistication.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#collection" className="hover:text-white transition-colors">Collection</a></li>
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="https://wa.me/9680011894" className="hover:text-white transition-colors " target="_blank" rel="noopener noreferrer">Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear}GOSSIP CONFETTI. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <a href="https://www.instagram.com/gossipconfettibyishika/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/gossipconfetti32/" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://wa.me/9680011894" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};
