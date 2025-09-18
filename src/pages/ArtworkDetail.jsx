
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, ShoppingBag, ZoomIn, Share2, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { toast } from '@/components/ui/use-toast';

const ArtworkDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Mock artwork data - in real app, this would come from API
  const artwork = {
    id: parseInt(id),
    title: "Reflexões Urbanas",
    artist: "Marina Silva",
    price: 2500,
    images: [
      "Contemporary urban landscape painting with vibrant colors - main view",
      "Contemporary urban landscape painting with vibrant colors - detail view",
      "Contemporary urban landscape painting with vibrant colors - side angle",
      "Contemporary urban landscape painting with vibrant colors - close up texture"
    ],
    technique: "Óleo sobre tela",
    dimensions: "80x60 cm",
    year: 2023,
    genre: "Contemporânea",
    theme: "Urbano",
    available: true,
    description: "Uma interpretação moderna da vida urbana através de cores vibrantes e formas dinâmicas. Esta obra captura a energia pulsante da cidade contemporânea, onde arquitetura e humanidade se encontram em uma dança visual fascinante.",
    fullDescription: "Reflexões Urbanas é uma obra que nasceu da observação atenta dos ritmos da cidade moderna. Marina Silva, com sua técnica refinada em óleo sobre tela, consegue transmitir não apenas a aparência visual do ambiente urbano, mas também sua essência emocional. As cores vibrantes - azuis profundos, vermelhos intensos e amarelos luminosos - criam um contraste dinâmico que espelha a diversidade e a intensidade da vida metropolitana. A composição, cuidadosamente equilibrada, guia o olhar do observador através de diferentes camadas de significado, desde os detalhes arquitetônicos até as sutis referências à presença humana no espaço urbano.",
    artistBio: "Marina Silva é uma artista contemporânea brasileira, formada pela Escola de Belas Artes da UFRJ. Suas obras exploram a relação entre o indivíduo e o ambiente urbano, utilizando técnicas tradicionais para abordar temas contemporâneos.",
    materials: "Tinta óleo de alta qualidade sobre tela de linho preparada",
    provenance: "Ateliê da artista",
    exhibitions: [
      "Mostra Coletiva 'Novos Olhares' - Galeria Contemporânea SP (2023)",
      "Exposição Individual 'Reflexões' - Centro Cultural Rio (2023)"
    ],
    certificate: true,
    shipping: {
      domestic: "Entrega em 5-7 dias úteis",
      international: "Entrega em 15-20 dias úteis",
      insurance: "Seguro total incluído",
      packaging: "Embalagem especializada para obras de arte"
    }
  };

  const similarArtworks = [
    {
      id: 2,
      title: "Serenidade Azul",
      artist: "Carlos Mendoza",
      price: 3200,
      image: "Abstract blue painting with flowing forms",
    },
    {
      id: 3,
      title: "Natureza Morta Moderna",
      artist: "Ana Beatriz",
      price: 1800,
      image: "Modern still life painting with geometric elements",
    },
    {
      id: 5,
      title: "Retrato Melancólico",
      artist: "Fernanda Costa",
      price: 3800,
      image: "Melancholic portrait painting with soft lighting",
    }
  ];

  const handleAddToCart = () => {
    if (!artwork.available) {
      toast({
        title: "❌ Obra indisponível",
        description: "Esta obra não está disponível para compra."
      });
      return;
    }
    
    addToCart(artwork);
    toast({
      title: "✅ Adicionado ao carrinho!",
      description: `"${artwork.title}" foi adicionada ao seu carrinho.`
    });
  };

  const handleWishlistToggle = () => {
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

  const handleShare = () => {
    toast({
      title: "🔗 Compartilhar",
      description: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const handleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  if (!artwork) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-playfair font-bold text-gray-900 mb-4">
            Obra não encontrada
          </h2>
          <Link to="/galeria">
            <Button>Voltar à Galeria</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{artwork.title} - {artwork.artist} | Aurora Galeria de Arte</title>
        <meta name="description" content={`${artwork.title} por ${artwork.artist}. ${artwork.description} Disponível na Aurora Galeria de Arte.`} />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <div className="bg-gray-50 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Link to="/" className="hover:text-accent-gold transition-colors">Início</Link>
              <span>/</span>
              <Link to="/galeria" className="hover:text-accent-gold transition-colors">Galeria</Link>
              <span>/</span>
              <span className="text-gray-900">{artwork.title}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Link to="/galeria">
              <Button variant="ghost" className="text-gray-600 hover:text-accent-gold">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar à Galeria
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative group">
                <img 
                  className={`w-full rounded-lg artwork-shadow transition-transform duration-300 ${
                    isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                  alt={`${artwork.title} - Vista ${selectedImage + 1}`}
                  onClick={handleZoom}
                 src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleZoom}
                  className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100"
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-2">
                {artwork.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative rounded-md overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === index
                        ? 'border-accent-gold'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img 
                      className="w-full h-20 object-cover"
                      alt={`${artwork.title} - Miniatura ${index + 1}`}
                     src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Header */}
              <div>
                <h1 className="text-4xl font-playfair font-bold text-gray-900 mb-2">
                  {artwork.title}
                </h1>
                <p className="text-xl text-gray-600 mb-4">por {artwork.artist}</p>
                
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-bold text-accent-gold">
                    R$ {artwork.price.toLocaleString('pt-BR')}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleWishlistToggle}
                      className={`${
                        isInWishlist(artwork.id) ? 'text-red-500' : 'text-gray-600'
                      } hover:text-red-500`}
                    >
                      <Heart className={`h-5 w-5 ${isInWishlist(artwork.id) ? 'fill-current' : ''}`} />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleShare}
                      className="text-gray-600 hover:text-accent-gold"
                    >
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-playfair font-semibold text-gray-900 mb-4">
                  Detalhes Técnicos
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Técnica:</span>
                    <p className="text-gray-600">{artwork.technique}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Dimensões:</span>
                    <p className="text-gray-600">{artwork.dimensions}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Ano:</span>
                    <p className="text-gray-600">{artwork.year}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Gênero:</span>
                    <p className="text-gray-600">{artwork.genre}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-playfair font-semibold text-gray-900 mb-3">
                  Sobre a Obra
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {artwork.description}
                </p>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {artwork.fullDescription}
                </p>
              </div>

              {/* Purchase Actions */}
              <div className="space-y-4">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={!artwork.available}
                  className="w-full bg-accent-teal hover:bg-teal-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  {artwork.available ? 'Adicionar ao Carrinho' : 'Obra Indisponível'}
                </Button>

                {artwork.available && (
                  <Link to="/checkout" state={{ artwork }}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white"
                    >
                      Comprar Agora
                    </Button>
                  </Link>
                )}
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-accent-gold" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Certificado</p>
                    <p className="text-xs text-gray-600">Autenticidade garantida</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Truck className="h-5 w-5 text-accent-gold" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Entrega Segura</p>
                    <p className="text-xs text-gray-600">Embalagem especializada</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <RotateCcw className="h-5 w-5 text-accent-gold" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Devolução</p>
                    <p className="text-xs text-gray-600">30 dias para trocar</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Artist Bio */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-playfair font-semibold text-gray-900 mb-4">
                Sobre o Artista
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                {artwork.artistBio}
              </p>
              <Button variant="outline" size="sm">
                Ver Mais Obras do Artista
              </Button>
            </div>

            {/* Shipping & Returns */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-playfair font-semibold text-gray-900 mb-4">
                Entrega e Devolução
              </h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Entrega Nacional:</span>
                  <p className="text-gray-600">{artwork.shipping.domestic}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Entrega Internacional:</span>
                  <p className="text-gray-600">{artwork.shipping.international}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Seguro:</span>
                  <p className="text-gray-600">{artwork.shipping.insurance}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Embalagem:</span>
                  <p className="text-gray-600">{artwork.shipping.packaging}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Similar Artworks */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16"
          >
            <h3 className="text-3xl font-playfair font-bold text-gray-900 mb-8 text-center">
              Obras Semelhantes
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {similarArtworks.map((similar, index) => (
                <motion.div
                  key={similar.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="bg-white rounded-lg artwork-shadow hover-lift overflow-hidden"
                >
                  <Link to={`/obra/${similar.id}`}>
                    <img 
                      className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                      alt={similar.title}
                     src="https://images.unsplash.com/photo-1609931095236-1ec29fc2f9d7" />
                  </Link>
                  
                  <div className="p-4">
                    <Link to={`/obra/${similar.id}`}>
                      <h4 className="font-playfair font-semibold text-gray-900 mb-1 hover:text-accent-gold transition-colors">
                        {similar.title}
                      </h4>
                    </Link>
                    <p className="text-gray-600 text-sm mb-2">{similar.artist}</p>
                    <p className="text-accent-gold font-bold">
                      R$ {similar.price.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default ArtworkDetail;
