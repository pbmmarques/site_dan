
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { toast } from '@/components/ui/use-toast';

const FeaturedArtworks = () => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const featuredArtworks = [
    {
      id: 1,
      title: "Reflexões Urbanas",
      artist: "Marina Silva",
      price: 2500,
      image: "Contemporary urban landscape painting with vibrant colors",
      technique: "Óleo sobre tela",
      dimensions: "80x60 cm"
    },
    {
      id: 2,
      title: "Serenidade Azul",
      artist: "Carlos Mendoza",
      price: 3200,
      image: "Abstract blue painting with flowing forms",
      technique: "Acrílica sobre tela",
      dimensions: "100x70 cm"
    },
    {
      id: 3,
      title: "Natureza Morta Moderna",
      artist: "Ana Beatriz",
      price: 1800,
      image: "Modern still life painting with geometric elements",
      technique: "Técnica mista",
      dimensions: "60x50 cm"
    },
    {
      id: 4,
      title: "Movimento Perpétuo",
      artist: "Roberto Lima",
      price: 4500,
      image: "Dynamic abstract painting with swirling motions",
      technique: "Óleo sobre tela",
      dimensions: "120x90 cm"
    }
  ];

  const handleAddToCart = (artwork) => {
    addToCart(artwork);
    toast({
      title: "✅ Adicionado ao carrinho!",
      description: `"${artwork.title}" foi adicionada ao seu carrinho.`
    });
  };

  const handleWishlistToggle = (artwork) => {
    if (isInWishlist(artwork.id)) {
      removeFromWishlist(artwork.id);
      toast({
        title: "💔 Removido da lista de desejos",
        description: `"${artwork.title}" foi removida da sua lista de desejos.`
      });
    } else {
      addToWishlist(artwork);
      toast({
        title: "❤️ Adicionado à lista de desejos!",
        description: `"${artwork.title}" foi adicionada à sua lista de desejos.`
      });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
            Destaques da Coleção
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Obras selecionadas que representam o melhor da arte contemporânea e clássica
          </p>
          <Link to="/galeria">
            <Button variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white">
              Ver Toda a Galeria
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-lg artwork-shadow hover-lift overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <Link to={`/obra/${artwork.id}`}>
                  <img 
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={artwork.title}
                   src="https://images.unsplash.com/photo-1577683954096-f2ee04da19f8" />
                </Link>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleWishlistToggle(artwork)}
                  className={`absolute top-3 right-3 bg-white bg-opacity-80 hover:bg-opacity-100 ${
                    isInWishlist(artwork.id) ? 'text-red-500' : 'text-gray-600'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isInWishlist(artwork.id) ? 'fill-current' : ''}`} />
                </Button>
              </div>

              <div className="p-6">
                <Link to={`/obra/${artwork.id}`}>
                  <h3 className="text-lg font-playfair font-semibold text-gray-900 mb-2 hover:text-accent-gold transition-colors">
                    {artwork.title}
                  </h3>
                </Link>
                
                <p className="text-gray-600 mb-2">{artwork.artist}</p>
                <p className="text-sm text-gray-500 mb-4">{artwork.technique} • {artwork.dimensions}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent-gold">
                    R$ {artwork.price.toLocaleString('pt-BR')}
                  </span>
                  
                  <Button
                    size="sm"
                    onClick={() => handleAddToCart(artwork)}
                    className="bg-accent-teal hover:bg-teal-700 text-white"
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Comprar
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedArtworks;
