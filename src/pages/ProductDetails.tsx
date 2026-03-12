import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Check, Minus, Plus, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="text-blue-600 hover:underline">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Add multiple items if quantity > 1
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm text-gray-500">
          <Link to="/" className="hover:text-black">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-black">Shop</Link>
          <span className="mx-2">/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-black">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-black">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Image */}
          <div className="aspect-square bg-gray-100 overflow-hidden">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-2">{product.name}</h1>
            <p className="text-lg text-gray-500 mb-6">{product.category}</p>
            
            <p className="text-2xl font-semibold text-gray-900 mb-6">${product.price.toFixed(2)}</p>
            
            <div className="prose prose-sm text-gray-600 mb-8">
              <p>{product.description}</p>
            </div>

            <div className="border-t border-gray-200 pt-8 mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-sm font-medium text-gray-900">Quantity</span>
                <div className="flex items-center border border-gray-300">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 text-sm font-medium border-x border-gray-300 min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 flex justify-center items-center px-8 py-4 border border-transparent text-base font-medium text-white transition-all duration-300 ${
                    isAdded ? 'bg-green-600 hover:bg-green-700' : 'bg-black hover:bg-gray-800'
                  }`}
                >
                  {isAdded ? (
                    <><Check className="w-5 h-5 mr-2" /> Added to Cart</>
                  ) : (
                    <><ShoppingBag className="w-5 h-5 mr-2" /> Add to Cart</>
                  )}
                </button>
              </div>
            </div>

            {/* Features list */}
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Truck className="w-5 h-5 mr-3 text-gray-400" />
                <span>Free shipping on orders over $150</span>
              </div>
              <div className="flex items-center">
                <ShieldCheck className="w-5 h-5 mr-3 text-gray-400" />
                <span>30-day money-back guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-gray-200">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-8">You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <Link key={p.id} to={`/products/${p.id}`} className="group">
                  <div className="relative aspect-square overflow-hidden bg-gray-100 mb-4">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900">{p.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-gray-900">${p.price.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
