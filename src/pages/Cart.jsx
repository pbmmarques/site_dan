import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { toast } from '@/components/ui/use-toast';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(id, newQuantity);
  };

  const handleRemoveItem = (item) => {
    removeFromCart(item.id);
    toast({
      title: "🗑️ Item removido",
      description: `"${item.title}" foi removida do seu carrinho.`
    });
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: "🧹 Carrinho limpo",
      description: "Todos os itens foram removidos do seu carrinho."
    });
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>Carrinho - Aurora Galeria de Arte</title>
          <meta name="description" content="Seu carrinho de compras na Aurora Galeria de Arte está vazio. Explore nossa galeria e encontre obras incríveis." />
        </Helmet>

        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-md mx-auto px-4"
          >
            <div className="mb-8">
              <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-4" />
              <h1 className="text-3xl font-playfair font-bold text-gray-900 mb-4">
                Seu carrinho está vazio
              </h1>
              <p className="text-gray-600 mb-8">
                Que tal explorar nossa galeria e descobrir obras incríveis?
              </p>
            </div>
            
            <Link to="/galeria">
              <Button size="lg" className="bg-accent-gold hover:bg-yellow-700 text-white">
                Explorar Galeria
              </Button>
            </Link>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Carrinho (${cartItems.length}) - Aurora Galeria de Arte`}</title>
        <meta name="description" content={`Seu carrinho contém ${cartItems.length} item${cartItems.length !== 1 ? 's' : ''}. Finalize sua compra na Aurora Galeria de Arte.`} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/galeria" className="inline-flex items-center text-gray-600 hover:text-accent-gold transition-colors mb-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Continuar Comprando
              </Link>
              
              <h1 className="text-4xl font-playfair font-bold text-gray-900 mb-2">
                Seu Carrinho
              </h1>
              <p className="text-gray-600">
                {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} selecionado{cartItems.length !== 1 ? 's' : ''}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-lg artwork-shadow"
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-playfair font-semibold text-gray-900">
                      Itens do Carrinho
                    </h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClearCart}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      Limpar Carrinho
                    </Button>
                  </div>
                </div>

                <div className="divide-y divide-gray-200">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                      className="p-6"
                    >
                      <div className="flex items-start space-x-4">
                        {/* Image */}
                        <Link to={`/obra/${item.id}`} className="flex-shrink-0">
                          <img
                            className="w-24 h-24 object-cover rounded-lg artwork-shadow hover:scale-105 transition-transform duration-300"
                            alt={item.title}
                           src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                        </Link>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <Link to={`/obra/${item.id}`}>
                            <h3 className="text-lg font-playfair font-semibold text-gray-900 hover:text-accent-gold transition-colors">
                              {item.title}
                            </h3>
                          </Link>
                          <p className="text-gray-600 mt-1">{item.artist}</p>
                          <p className="text-sm text-gray-500 mt-1">
                            {item.technique} • {item.dimensions}
                          </p>
                          
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center space-x-3">
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                disabled={item.quantity <= 1}
                                className="h-8 w-8"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              
                              <span className="text-gray-900 font-medium min-w-[2rem] text-center">
                                {item.quantity}
                              </span>
                              
                              <Button
                                variant="outline"
                                size="icon"
                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                className="h-8 w-8"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveItem(item)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Remover
                            </Button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-lg font-bold text-accent-gold">
                            R$ {(item.price * item.quantity).toLocaleString('pt-BR')}
                          </p>
                          {item.quantity > 1 && (
                            <p className="text-sm text-gray-500">
                              R$ {item.price.toLocaleString('pt-BR')} cada
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white rounded-lg artwork-shadow p-6 sticky top-8"
              >
                <h2 className="text-xl font-playfair font-semibold text-gray-900 mb-6">
                  Resumo do Pedido
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>R$ {getCartTotal().toLocaleString('pt-BR')}</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Frete</span>
                    <span className="text-green-600">Grátis</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Seguro</span>
                    <span>Incluído</span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex justify-between text-lg font-bold text-gray-900">
                      <span>Total</span>
                      <span className="text-accent-gold">
                        R$ {getCartTotal().toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </div>
                </div>

                <Link to="/checkout">
                  <Button size="lg" className="w-full bg-accent-teal hover:bg-teal-700 text-white mb-4">
                    Finalizar Compra
                  </Button>
                </Link>

                <Link to="/galeria">
                  <Button variant="outline" size="lg" className="w-full">
                    Continuar Comprando
                  </Button>
                </Link>

                {/* Security Features */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm font-medium text-gray-900 mb-3">
                    Compra Segura
                  </h3>
                  <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Certificado de autenticidade incluído</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Embalagem especializada</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Seguro total durante o transporte</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>30 dias para devolução</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;