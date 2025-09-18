import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import HeroCarousel from '@/components/HeroCarousel';
import FeaturedArtworks from '@/components/FeaturedArtworks';

const Home = () => {
  const features = [
    {
      icon: Star,
      title: 'Obras Exclusivas',
      description: 'Coleções únicas de artistas renomados e emergentes'
    },
    {
      icon: Shield,
      title: 'Certificado de Autenticidade',
      description: 'Todas as obras acompanham certificado de autenticidade'
    },
    {
      icon: Truck,
      title: 'Entrega Segura',
      description: 'Embalagem especializada e seguro total durante o transporte'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Aurora Galeria de Arte - Início</title>
        <meta name="description" content="Bem-vindo à Aurora Galeria de Arte. Descubra obras exclusivas, coleções únicas e a beleza da arte contemporânea e clássica." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <HeroCarousel />
          
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="text-center text-white max-w-4xl mx-auto px-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-7xl font-playfair font-bold mb-6 text-shadow"
              >
                Aurora Galeria
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl mb-8 font-light text-shadow"
              >
                Onde a arte encontra a alma
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link to="/galeria">
                  <Button size="lg" className="bg-accent-gold hover:bg-yellow-700 text-white px-8 py-3 text-lg">
                    Ver Obras
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                
                <Link to="/sobre">
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 text-lg">
                    Sobre Nós
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-4">
                Por que escolher a Aurora?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Mais de uma década dedicada à arte, oferecendo experiências únicas e obras de qualidade excepcional
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center p-8 bg-white rounded-lg artwork-shadow hover-lift"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-gold bg-opacity-10 rounded-full mb-6">
                    <feature.icon className="h-8 w-8 text-accent-gold" />
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Artworks */}
        <FeaturedArtworks />

      </div>
    </>
  );
};

export default Home;