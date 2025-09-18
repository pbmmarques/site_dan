
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Users, Heart, Globe } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Paixão pela Arte',
      description: 'Acreditamos que a arte tem o poder de transformar vidas e conectar pessoas através de emoções universais.'
    },
    {
      icon: Award,
      title: 'Excelência',
      description: 'Comprometemo-nos com a mais alta qualidade em cada obra que apresentamos, garantindo autenticidade e valor.'
    },
    {
      icon: Users,
      title: 'Comunidade',
      description: 'Construímos pontes entre artistas e colecionadores, criando uma comunidade vibrante de amantes da arte.'
    },
    {
      icon: Globe,
      title: 'Acessibilidade',
      description: 'Tornamos a arte acessível a todos, democratizando o acesso a obras de qualidade excepcional.'
    }
  ];

  const team = [
    {
      name: 'Isabella Rodrigues',
      role: 'Fundadora & Curadora Chefe',
      image: 'Professional portrait of art gallery founder Isabella Rodrigues',
      bio: 'Formada em História da Arte pela USP, Isabella tem mais de 15 anos de experiência no mercado de arte contemporânea.'
    },
    {
      name: 'Marcus Oliveira',
      role: 'Diretor de Aquisições',
      image: 'Professional portrait of art director Marcus Oliveira',
      bio: 'Especialista em arte brasileira contemporânea, Marcus é responsável pela curadoria e aquisição de novas obras.'
    },
    {
      name: 'Sofia Chen',
      role: 'Gerente de Relacionamento',
      image: 'Professional portrait of relationship manager Sofia Chen',
      bio: 'Sofia cuida do relacionamento com nossos clientes e artistas, garantindo uma experiência excepcional para todos.'
    }
  ];

  const milestones = [
    {
      year: '2010',
      title: 'Fundação',
      description: 'Aurora Galeria de Arte é fundada com a missão de democratizar o acesso à arte de qualidade.'
    },
    {
      year: '2015',
      title: 'Expansão Digital',
      description: 'Lançamento da plataforma online, permitindo acesso global às nossas coleções.'
    },
    {
      year: '2018',
      title: 'Reconhecimento',
      description: 'Premiada como "Melhor Galeria Emergente" pela Associação Brasileira de Arte Contemporânea.'
    },
    {
      year: '2020',
      title: 'Inovação',
      description: 'Pioneira em experiências virtuais de arte durante a pandemia, mantendo a arte acessível.'
    },
    {
      year: '2024',
      title: 'Nova Era',
      description: 'Lançamento da nova plataforma digital com tecnologia de ponta e experiência aprimorada.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Sobre Nós - Aurora Galeria de Arte</title>
        <meta name="description" content="Conheça a história da Aurora Galeria de Arte, nossa missão, valores e a equipe dedicada a democratizar o acesso à arte de qualidade." />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative h-96 flex items-center justify-center overflow-hidden">
          <img 
            className="absolute inset-0 w-full h-full object-cover"
            alt="Interior elegante da Aurora Galeria de Arte"
           src="https://images.unsplash.com/photo-1564249817873-c9974eaf7c42" />
          
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative text-center text-white max-w-4xl mx-auto px-4"
          >
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-4 text-shadow">
              Nossa História
            </h1>
            <p className="text-xl md:text-2xl font-light text-shadow">
              Mais de uma década dedicada à arte e à cultura
            </p>
          </motion.div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-playfair font-bold text-gray-900 mb-6">
                Nossa Missão
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                A Aurora Galeria de Arte nasceu do sonho de democratizar o acesso à arte de qualidade, 
                conectando artistas talentosos com colecionadores e amantes da arte em todo o mundo. 
                Acreditamos que a arte tem o poder de transformar vidas, inspirar mudanças e criar 
                conexões profundas entre as pessoas.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-white rounded-lg artwork-shadow hover-lift"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-gold bg-opacity-10 rounded-full mb-6">
                    <value.icon className="h-8 w-8 text-accent-gold" />
                  </div>
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-4">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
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
                Nossa Jornada
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Marcos importantes que definiram nossa trajetória ao longo dos anos
              </p>
            </motion.div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-accent-gold opacity-20"></div>

              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className={`flex items-center ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="bg-white p-6 rounded-lg artwork-shadow">
                        <span className="text-2xl font-bold text-accent-gold font-playfair">
                          {milestone.year}
                        </span>
                        <h3 className="text-xl font-playfair font-semibold text-gray-900 mt-2 mb-3">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Dot */}
                    <div className="relative z-10 w-4 h-4 bg-accent-gold rounded-full border-4 border-white shadow-lg"></div>

                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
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
                Nossa Equipe
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Profissionais apaixonados pela arte, dedicados a oferecer a melhor experiência para nossos clientes
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center bg-white p-8 rounded-lg artwork-shadow hover-lift"
                >
                  <div className="mb-6">
                    <img 
                      className="w-32 h-32 rounded-full mx-auto object-cover artwork-shadow"
                      alt={`Foto de ${member.name}`}
                     src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  </div>
                  
                  <h3 className="text-xl font-playfair font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-accent-gold font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {member.bio}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Photos Section */}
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
                Nosso Espaço
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Um ambiente cuidadosamente projetado para valorizar cada obra e proporcionar uma experiência única
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Modern art gallery interior with white walls and spotlights",
                "Art gallery exhibition space with contemporary paintings",
                "Elegant gallery reception area with modern furniture",
                "Gallery workshop space with artists working",
                "Private viewing room with comfortable seating",
                "Gallery storage area with professional art handling"
              ].map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative overflow-hidden rounded-lg artwork-shadow hover-lift"
                >
                  <img 
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                    alt={`Espaço da galeria ${index + 1}`}
                   src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-accent-teal">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-playfair font-bold text-white mb-4">
                Vamos Conversar?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Estamos sempre prontos para ajudar você a encontrar a obra perfeita ou responder suas dúvidas sobre arte
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:contato@auroragaleria.com"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent-gold hover:bg-yellow-700 text-white font-medium rounded-md transition-colors"
                >
                  Enviar E-mail
                </a>
                <a
                  href="tel:+5511999988888"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 text-white font-medium rounded-md transition-colors"
                >
                  Ligar Agora
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
