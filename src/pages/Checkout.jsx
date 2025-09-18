
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { CreditCard, Truck, Shield, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { toast } from '@/components/ui/use-toast';

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  
  const checkoutItems = location.state?.artwork ? [location.state.artwork] : cartItems;
  const total = location.state?.artwork ? location.state.artwork.price : getCartTotal();

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Brasil',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    specialInstructions: ''
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      
      if (!location.state?.artwork) {
        clearCart();
      }
      
      toast({
        title: "🎉 Compra realizada com sucesso!",
        description: "Você receberá um e-mail de confirmação em breve."
      });
      
      navigate('/');
    }, 3000);
  };

  const steps = [
    { number: 1, title: 'Informações Pessoais' },
    { number: 2, title: 'Endereço de Entrega' },
    { number: 3, title: 'Pagamento' }
  ];

  if (checkoutItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-4">
            Nenhum item para checkout
          </h2>
          <Button onClick={() => navigate('/galeria')}>
            Voltar à Galeria
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout - Aurora Galeria de Arte</title>
        <meta name="description" content="Finalize sua compra na Aurora Galeria de Arte. Processo seguro e rápido para adquirir suas obras favoritas." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
                Finalizar Compra
              </h1>
              
              <div className="flex items-center space-x-4">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                      currentStep >= step.number ? 'bg-accent-gold text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {currentStep > step.number ? <Check className="h-4 w-4" /> : step.number}
                    </div>
                    <span className={`ml-3 font-medium ${
                      currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </span>
                    {index < steps.length - 1 && (
                      <div className="w-16 h-0.5 bg-gray-200 ml-4"></div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-lg artwork-shadow p-8"
              >
                {currentStep === 1 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-6">
                      1. Informações Pessoais
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                        <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sobrenome</label>
                        <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                        <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Telefone</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-6">
                      2. Endereço de Entrega
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Endereço</label>
                        <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cidade</label>
                        <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
                        <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">CEP</label>
                        <input type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">País</label>
                        <input type="text" name="country" value={formData.country} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-6">
                      3. Pagamento
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Número do Cartão</label>
                        <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nome no Cartão</label>
                        <input type="text" name="cardName" value={formData.cardName} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Data de Validade (MM/AA)</label>
                          <input type="text" name="expiryDate" value={formData.expiryDate} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                          <input type="text" name="cvv" value={formData.cvv} onChange={handleInputChange} className="w-full px-3 py-2 border border-gray-300 rounded-md" required />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div className="mt-8 flex justify-between">
                  {currentStep > 1 && (
                    <Button type="button" variant="outline" onClick={handlePrevStep}>
                      Voltar
                    </Button>
                  )}
                  {currentStep < 3 && (
                    <Button type="button" onClick={handleNextStep} className="ml-auto">
                      Próximo
                    </Button>
                  )}
                  {currentStep === 3 && (
                    <Button type="submit" disabled={isProcessing} className="ml-auto bg-accent-teal hover:bg-teal-700 text-white">
                      {isProcessing ? 'Processando...' : `Pagar R$ ${total.toLocaleString('pt-BR')}`}
                    </Button>
                  )}
                </div>
              </motion.div>
            </div>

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
                  {checkoutItems.map(item => (
                    <div key={item.id} className="flex items-start space-x-4">
                      <img 
                        className="w-16 h-16 object-cover rounded-lg"
                        alt={item.title}
                       src="https://images.unsplash.com/photo-1604107281873-89f567750b25" />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{item.title}</p>
                        <p className="text-sm text-gray-600">{item.artist}</p>
                      </div>
                      <p className="font-semibold text-gray-800">R$ {item.price.toLocaleString('pt-BR')}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>R$ {total.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Frete</span>
                    <span className="text-green-600">Grátis</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span className="text-accent-gold">R$ {total.toLocaleString('pt-BR')}</span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200 space-y-3 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-accent-gold mr-3" />
                    <span>Pagamento seguro com criptografia SSL</span>
                  </div>
                  <div className="flex items-center">
                    <Truck className="h-5 w-5 text-accent-gold mr-3" />
                    <span>Entrega especializada e com seguro</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Checkout;
