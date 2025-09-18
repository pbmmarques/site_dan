
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Filter, Grid, List, Heart, ShoppingBag, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { toast } from '@/components/ui/use-toast';

const Gallery = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [filters, setFilters] = useState({
    artist: '',
    genre: '',
    technique: '',
    theme: '',
    priceRange: [0, 10000],
    availability: 'all'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Mock artworks data
  const allArtworks = [
    {
      id: 1,
      title: "Reflexões Urbanas",
      artist: "Marina Silva",
      price: 2500,
      image: "Contemporary urban landscape painting with vibrant colors",
      technique: "Óleo sobre tela",
      dimensions: "80x60 cm",
      year: 2023,
      genre: "Contemporânea",
      theme: "Urbano",
      available: true,
      description: "Uma interpretação moderna da vida urbana através de cores vibrantes e formas dinâmicas."
    },
    {
      id: 2,
      title: "Serenidade Azul",
      artist: "Carlos Mendoza",
      price: 3200,
      image: "Abstract blue painting with flowing forms",
      technique: "Acrílica sobre tela",
      dimensions: "100x70 cm",
      year: 2022,
      genre: "Abstrata",
      theme: "Natureza",
      available: true,
      description: "Formas fluidas em tons de azul que evocam tranquilidade e movimento."
    },
    {
      id: 3,
      title: "Natureza Morta Moderna",
      artist: "Ana Beatriz",
      price: 1800,
      image: "Modern still life painting with geometric elements",
      technique: "Técnica mista",
      dimensions: "60x50 cm",
      year: 2023,
      genre: "Moderna",
      theme: "Natureza Morta",
      available: true,
      description: "Uma reinterpretação contemporânea da natureza morta clássica."
    },
    {
      id: 4,
      title: "Movimento Perpétuo",
      artist: "Roberto Lima",
      price: 4500,
      image: "Dynamic abstract painting with swirling motions",
      technique: "Óleo sobre tela",
      dimensions: "120x90 cm",
      year: 2021,
      genre: "Abstrata",
      theme: "Movimento",
      available: false,
      description: "Energia e movimento capturados em pinceladas dinâmicas e cores vibrantes."
    },
    {
      id: 5,
      title: "Retrato Melancólico",
      artist: "Fernanda Costa",
      price: 3800,
      image: "Melancholic portrait painting with soft lighting",
      technique: "Óleo sobre tela",
      dimensions: "70x50 cm",
      year: 2023,
      genre: "Realista",
      theme: "Retrato",
      available: true,
      description: "Um retrato que captura a profundidade emocional através de luz e sombra."
    },
    {
      id: 6,
      title: "Paisagem Onírica",
      artist: "João Santos",
      price: 2900,
      image: "Dreamlike landscape painting with surreal elements",
      technique: "Acrílica sobre tela",
      dimensions: "90x60 cm",
      year: 2022,
      genre: "Surrealista",
      theme: "Paisagem",
      available: true,
      description: "Uma paisagem que transcende a realidade, explorando o mundo dos sonhos."
    }
  ];

  // Filter and search logic
  const filteredArtworks = useMemo(() => {
    let filtered = allArtworks.filter(artwork => {
      const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           artwork.artist.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesArtist = !filters.artist || artwork.artist.toLowerCase().includes(filters.artist.toLowerCase());
      const matchesGenre = !filters.genre || artwork.genre === filters.genre;
      const matchesTechnique = !filters.technique || artwork.technique.includes(filters.technique);
      const matchesTheme = !filters.theme || artwork.theme === filters.theme;
      const matchesPrice = artwork.price >= filters.priceRange[0] && artwork.price <= filters.priceRange[1];
      const matchesAvailability = filters.availability === 'all' || 
                                 (filters.availability === 'available' && artwork.available) ||
                                 (filters.availability === 'sold' && !artwork.available);

      return matchesSearch && matchesArtist && matchesGenre && matchesTechnique && 
             matchesTheme && matchesPrice && matchesAvailability;
    });

    // Sort logic
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'artist':
          return a.artist.localeCompare(b.artist);
        case 'year':
          return b.year - a.year;
        default:
          return a.title.localeCompare(b.title);
      }
    });

    return filtered;
  }, [allArtworks, filters, searchTerm, sortBy]);

  const handleAddToCart = (artwork) => {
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

  const resetFilters = () => {
    setFilters({
      artist: '',
      genre: '',
      technique: '',
      theme: '',
      priceRange: [0, 10000],
      availability: 'all'
    });
    setSearchTerm('');
  };

  return (
    <>
      <Helmet>
        <title>Galeria - Aurora Galeria de Arte</title>
        <meta name="description" content="Explore nossa coleção completa de obras de arte. Filtre por artista, gênero, técnica e encontre a obra perfeita para você." />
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
              <h1 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
                Nossa Galeria
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl">
                Descubra obras únicas de artistas talentosos. Use os filtros para encontrar exatamente o que procura.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-80 space-y-6"
            >
              <div className="bg-white p-6 rounded-lg artwork-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-playfair font-semibold text-gray-900">
                    Filtros
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetFilters}
                    className="text-accent-gold hover:text-yellow-700"
                  >
                    Limpar
                  </Button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Buscar
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Título ou artista..."
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Artist Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Artista
                  </label>
                  <input
                    type="text"
                    value={filters.artist}
                    onChange={(e) => setFilters(prev => ({ ...prev, artist: e.target.value }))}
                    placeholder="Nome do artista..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                  />
                </div>

                {/* Genre Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gênero
                  </label>
                  <select
                    value={filters.genre}
                    onChange={(e) => setFilters(prev => ({ ...prev, genre: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                  >
                    <option value="">Todos os gêneros</option>
                    <option value="Contemporânea">Contemporânea</option>
                    <option value="Abstrata">Abstrata</option>
                    <option value="Moderna">Moderna</option>
                    <option value="Realista">Realista</option>
                    <option value="Surrealista">Surrealista</option>
                  </select>
                </div>

                {/* Technique Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Técnica
                  </label>
                  <select
                    value={filters.technique}
                    onChange={(e) => setFilters(prev => ({ ...prev, technique: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                  >
                    <option value="">Todas as técnicas</option>
                    <option value="Óleo">Óleo sobre tela</option>
                    <option value="Acrílica">Acrílica sobre tela</option>
                    <option value="Técnica mista">Técnica mista</option>
                  </select>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Faixa de Preço: R$ {filters.priceRange[0]} - R$ {filters.priceRange[1]}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={filters.priceRange[0]}
                      onChange={(e) => setFilters(prev => ({ 
                        ...prev, 
                        priceRange: [parseInt(e.target.value), prev.priceRange[1]]
                      }))}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      step="100"
                      value={filters.priceRange[1]}
                      onChange={(e) => setFilters(prev => ({ 
                        ...prev, 
                        priceRange: [prev.priceRange[0], parseInt(e.target.value)]
                      }))}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Availability Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Disponibilidade
                  </label>
                  <select
                    value={filters.availability}
                    onChange={(e) => setFilters(prev => ({ ...prev, availability: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent"
                  >
                    <option value="all">Todas</option>
                    <option value="available">Disponíveis</option>
                    <option value="sold">Vendidas</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white p-4 rounded-lg artwork-shadow mb-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                      {filteredArtworks.length} obra{filteredArtworks.length !== 1 ? 's' : ''} encontrada{filteredArtworks.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Sort */}
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent text-sm"
                    >
                      <option value="title">Ordenar por Título</option>
                      <option value="artist">Ordenar por Artista</option>
                      <option value="price-low">Menor Preço</option>
                      <option value="price-high">Maior Preço</option>
                      <option value="year">Mais Recente</option>
                    </select>

                    {/* View Mode */}
                    <div className="flex border border-gray-300 rounded-md">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setViewMode('grid')}
                        className="rounded-r-none"
                      >
                        <Grid className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'ghost'}
                        size="sm"
                        onClick={() => setViewMode('list')}
                        className="rounded-l-none"
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Artworks Grid/List */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-6'
                }
              >
                {filteredArtworks.map((artwork, index) => (
                  <motion.div
                    key={artwork.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`bg-white rounded-lg artwork-shadow hover-lift overflow-hidden ${
                      viewMode === 'list' ? 'flex' : ''
                    } ${!artwork.available ? 'opacity-75' : ''}`}
                  >
                    <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : ''}`}>
                      <Link to={`/obra/${artwork.id}`}>
                        <img 
                          className={`object-cover group-hover:scale-105 transition-transform duration-500 ${
                            viewMode === 'list' ? 'w-full h-full' : 'w-full h-64'
                          }`}
                          alt={artwork.title}
                         src="https://images.unsplash.com/photo-1577683954096-f2ee04da19f8" />
                      </Link>
                      
                      {!artwork.available && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <span className="text-white font-semibold bg-red-600 px-3 py-1 rounded">
                            VENDIDA
                          </span>
                        </div>
                      )}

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

                    <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                      <Link to={`/obra/${artwork.id}`}>
                        <h3 className="text-lg font-playfair font-semibold text-gray-900 mb-2 hover:text-accent-gold transition-colors">
                          {artwork.title}
                        </h3>
                      </Link>
                      
                      <p className="text-gray-600 mb-2">{artwork.artist}</p>
                      <p className="text-sm text-gray-500 mb-2">{artwork.technique} • {artwork.dimensions}</p>
                      <p className="text-sm text-gray-500 mb-4">{artwork.year}</p>
                      
                      {viewMode === 'list' && (
                        <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                          {artwork.description}
                        </p>
                      )}
                      
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-accent-gold">
                          R$ {artwork.price.toLocaleString('pt-BR')}
                        </span>
                        
                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(artwork)}
                          disabled={!artwork.available}
                          className="bg-accent-teal hover:bg-teal-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          {artwork.available ? 'Comprar' : 'Indisponível'}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {filteredArtworks.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="text-center py-12"
                >
                  <div className="text-gray-400 mb-4">
                    <Filter className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-2">
                    Nenhuma obra encontrada
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Tente ajustar os filtros ou termos de busca.
                  </p>
                  <Button onClick={resetFilters} variant="outline">
                    Limpar Filtros
                  </Button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Gallery;
