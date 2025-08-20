import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Star, Coffee, Utensils, Heart, Users, Award, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Toaster } from '@/components/ui/toaster.jsx';
import { useToast } from '@/components/ui/use-toast.js';

function App() {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "🚧 Esta función aún no está implementada",
      description: "¡Pero no te preocupes! Puedes solicitarla en tu próximo mensaje 🚀",
      duration: 4000,
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Yawarmayo - Emolientería Andina Auténtica en Cusco</title>
        <meta name="description" content="Descubre los sabores auténticos de los Andes en Yawarmayo. Mates tradicionales, emolientes frescos y comida al paso en el corazón de Cusco, Perú." />
        <meta property="og:title" content="Yawarmayo - Emolientería Andina Auténtica en Cusco" />
        <meta property="og:description" content="Descubre los sabores auténticos de los Andes en Yawarmayo. Mates tradicionales, emolientes frescos y comida al paso en el corazón de Cusco, Perú." />
      </Helmet>

      <div className="min-h-screen">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-lg z-50 border-b-2 border-yellow-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center space-x-2"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-full flex items-center justify-center">
                  <Coffee className="w-6 h-6 text-white" />
                </div>
                <span className="font-playfair text-2xl font-bold text-gradient-inca">Yawarmayo</span>
              </motion.div>
              
              <div className="hidden md:flex space-x-8">
                {['inicio', 'productos', 'nosotros', 'galeria', 'contacto'].map((item, index) => (
                  <motion.button
                    key={item}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => scrollToSection(item)}
                    className="text-amber-800 hover:text-yellow-600 font-medium transition-colors capitalize"
                  >
                    {item === 'nosotros' ? 'Nosotros' : item}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-inca-pattern">
          <div className="absolute inset-0 pattern-inca opacity-30"></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="font-playfair text-5xl md:text-7xl font-bold text-gradient-inca">
                  Yawarmayo
                </h1>
                <p className="text-xl md:text-2xl text-amber-800 font-medium">
                  Emolientería Andina Auténtica
                </p>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                  Descubre los sabores ancestrales de los Andes cusqueños. Mates tradicionales, emolientes frescos y comida al paso preparados con amor y tradición.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  onClick={() => scrollToSection('productos')}
                  className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white px-8 py-3 text-lg shadow-inca"
                >
                  Descubre Nuestros Sabores
                </Button>
                <Button 
                  variant="outline"
                  onClick={handleNotImplemented}
                  className="border-2 border-yellow-600 text-yellow-700 hover:bg-yellow-50 px-8 py-3 text-lg"
                >
                  Ordena Ahora
                </Button>
              </div>

              <div className="flex justify-center items-center space-x-8 text-amber-700">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>Cusco, Perú</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>7:00 AM - 10:00 PM</span>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-yellow-600" />
          </motion.div>

          <div className="absolute top-20 left-10 w-32 h-32 opacity-20">
            <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-400 rounded-lg pattern-inca"></div>
          </div>
          <div className="absolute bottom-20 right-10 w-24 h-24 opacity-20">
            <div className="w-full h-full bg-gradient-to-br from-amber-400 to-red-400 rounded-full pattern-inca"></div>
          </div>
        </section>

        {/* Products Section */}
        <section id="productos" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gradient-inca mb-4">
                Nuestros Sabores Andinos
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Cada bebida y plato cuenta la historia milenaria de nuestros ancestros, preparados con ingredientes frescos y recetas tradicionales.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 mb-16">
              {/* Bebidas */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-8 shadow-inca"
              >
                <div className="flex items-center mb-6">
                  <Coffee className="w-8 h-8 text-yellow-600 mr-3" />
                  <h3 className="font-playfair text-2xl font-bold text-amber-800">Bebidas Tradicionales</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: 'Emoliente Clásico', price: 'S/ 3.50', desc: 'Bebida caliente con hierbas medicinales andinas' },
                    { name: 'Mate de Coca', price: 'S/ 4.00', desc: 'Tradicional infusión energizante de altura' },
                    { name: 'Té de Muña', price: 'S/ 3.50', desc: 'Aromática hierba digestiva de los Andes' },
                    { name: 'Chicha Morada Fría', price: 'S/ 5.00', desc: 'Refrescante bebida de maíz morado con especias' },
                    { name: 'Emoliente Especial', price: 'S/ 4.50', desc: 'Nuestra receta secreta con miel de abeja' }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex justify-between items-start bg-white/70 rounded-lg p-4 hover:bg-white/90 transition-colors"
                    >
                      <div>
                        <h4 className="font-semibold text-amber-800">{item.name}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                      <span className="font-bold text-yellow-600">{item.price}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Comida */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 shadow-inca"
              >
                <div className="flex items-center mb-6">
                  <Utensils className="w-8 h-8 text-orange-600 mr-3" />
                  <h3 className="font-playfair text-2xl font-bold text-amber-800">Comida al Paso</h3>
                </div>
                
                <div className="space-y-4">
                  {[
                    { name: 'Salchipapas Clásicas', price: 'S/ 8.00', desc: 'Papas fritas doradas con salchicha y salsas' },
                    { name: 'Pollipapas Especiales', price: 'S/ 12.00', desc: 'Pollo a la plancha con papas y ensalada' },
                    { name: 'Anticuchos de Corazón', price: 'S/ 15.00', desc: 'Brochetas tradicionales con ají panca' },
                    { name: 'Tamales Cusqueños', price: 'S/ 6.00', desc: 'Envueltos en hojas de plátano, receta ancestral' },
                    { name: 'Empanadas Andinas', price: 'S/ 4.50', desc: 'Rellenas de carne, pollo o queso' }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex justify-between items-start bg-white/70 rounded-lg p-4 hover:bg-white/90 transition-colors"
                    >
                      <div>
                        <h4 className="font-semibold text-amber-800">{item.name}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                      <span className="font-bold text-orange-600">{item.price}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Button 
                onClick={handleNotImplemented}
                className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white px-8 py-3 text-lg shadow-inca"
              >
                Ver Menú Completo
              </Button>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="nosotros" className="py-20 bg-inca-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gradient-inca mb-6">
                  Nuestra Historia Andina
                </h2>
                <div className="space-y-6 text-gray-700">
                  <p className="text-lg">
                    En el corazón de Cusco, donde los Andes abrazan la ciudad imperial, nace Yawarmayo. 
                    Nuestro nombre, que significa "río de sangre" en quechua, honra la fuerza vital que 
                    fluye por nuestras venas andinas.
                  </p>
                  <p>
                    Desde hace más de una década, hemos preservado las recetas ancestrales de nuestros 
                    abuelos, combinando la sabiduría milenaria con la frescura de ingredientes locales. 
                    Cada mate, cada emoliente, cada plato cuenta una historia de tradición y amor.
                  </p>
                  <p>
                    Somos más que una emolientería: somos guardianes de la cultura gastronómica cusqueña, 
                    un puente entre el pasado glorioso y el presente vibrante de nuestra tierra sagrada.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-6 mt-8">
                  {[
                    { icon: Heart, title: 'Tradición', desc: 'Recetas ancestrales' },
                    { icon: Users, title: 'Comunidad', desc: 'Familia cusqueña' },
                    { icon: Award, title: 'Calidad', desc: 'Ingredientes frescos' }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="font-semibold text-amber-800">{item.title}</h4>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-inca">
                  <div 
                    className="w-full h-96 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 pattern-inca flex items-center justify-center"
                  >
                    <div className="text-center text-amber-800">
                      <Coffee className="w-16 h-16 mx-auto mb-4 opacity-60" />
                      <p className="text-lg font-playfair">Interior Acogedor</p>
                      <p className="text-sm">Decoración Andina Tradicional</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white rounded-2xl shadow-inca flex items-center justify-center">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm font-semibold text-gray-800">Excelencia</p>
                    <p className="text-xs text-gray-600">Cusqueña</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="galeria" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gradient-inca mb-4">
                Galería de Sabores
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Descubre la belleza de nuestros productos y el ambiente único que te espera en Yawarmayo.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { alt: 'Emoliente humeante servido en vaso tradicional', desc: 'Emoliente tradicional humeante con hierbas andinas', icon: Coffee, color: 'from-amber-400 to-orange-500' },
                { alt: 'Mate de coca en taza de cerámica cusqueña', desc: 'Mate de coca servido en cerámica tradicional', icon: Coffee, color: 'from-green-400 to-emerald-500' },
                { alt: 'Salchipapas doradas con salsas coloridas', desc: 'Salchipapas crujientes con salsas caseras', icon: Utensils, color: 'from-yellow-400 to-orange-500' },
                { alt: 'Anticuchos asándose en parrilla tradicional', desc: 'Anticuchos preparándose en parrilla de carbón', icon: Utensils, color: 'from-red-400 to-orange-500' },
                { alt: 'Interior del local con decoración andina', desc: 'Ambiente acogedor con textiles y decoración andina', icon: Heart, color: 'from-purple-400 to-pink-500' },
                { alt: 'Chicha morada en jarra de barro', desc: 'Chicha morada refrescante en jarra artesanal', icon: Coffee, color: 'from-purple-400 to-indigo-500' },
                { alt: 'Tamales envueltos en hojas de plátano', desc: 'Tamales tradicionales envueltos en hojas naturales', icon: Utensils, color: 'from-green-400 to-lime-500' },
                { alt: 'Vista exterior del local Yawarmayo', desc: 'Fachada del local con letrero tradicional', icon: MapPin, color: 'from-blue-400 to-cyan-500' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative group cursor-pointer rounded-xl overflow-hidden shadow-lg"
                >
                  <div className={`w-full h-48 bg-gradient-to-br ${item.color} pattern-inca flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon className="w-12 h-12 text-white opacity-80" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-medium">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-20 bg-gradient-to-br from-yellow-600 to-orange-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">
                Visítanos en Cusco
              </h2>
              <p className="text-xl opacity-90 max-w-3xl mx-auto">
                Te esperamos con los brazos abiertos y los sabores más auténticos de los Andes. 
                ¡Ven y vive la experiencia Yawarmayo!
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                  <h3 className="font-playfair text-2xl font-bold mb-6">Información de Contacto</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <MapPin className="w-6 h-6 text-yellow-200" />
                      <div>
                        <p className="font-semibold">Dirección</p>
                        <p className="opacity-90">Av. El Sol 123, Centro Histórico, Cusco</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Phone className="w-6 h-6 text-yellow-200" />
                      <div>
                        <p className="font-semibold">Teléfono</p>
                        <p className="opacity-90">+51 984 123 456</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <Clock className="w-6 h-6 text-yellow-200" />
                      <div>
                        <p className="font-semibold">Horarios</p>
                        <p className="opacity-90">Lunes a Domingo: 7:00 AM - 10:00 PM</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4 mt-8">
                    <Button 
                      onClick={handleNotImplemented}
                      className="bg-green-600 hover:bg-green-700 text-white flex-1"
                    >
                      WhatsApp
                    </Button>
                    <Button 
                      onClick={handleNotImplemented}
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-yellow-600 flex-1"
                    >
                      Llamar
                    </Button>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
              >
                <h3 className="font-playfair text-2xl font-bold mb-6">Envíanos un Mensaje</h3>
                
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleNotImplemented(); }}>
                  <div>
                    <input
                      type="text"
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Tu email"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                    />
                  </div>
                  <div>
                    <textarea
                      rows="4"
                      placeholder="Tu mensaje"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-300 resize-none"
                    ></textarea>
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-white text-yellow-600 hover:bg-yellow-50 font-semibold py-3"
                  >
                    Enviar Mensaje
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-amber-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-full flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-playfair text-2xl font-bold">Yawarmayo</span>
                </div>
                <p className="text-amber-200 mb-4">
                  Preservando los sabores ancestrales de los Andes cusqueños desde el corazón de la ciudad imperial.
                </p>
                <div className="flex space-x-4">
                  <Button 
                    onClick={handleNotImplemented}
                    variant="ghost" 
                    size="icon"
                    className="text-amber-200 hover:text-white hover:bg-amber-800"
                  >
                    <span className="sr-only">Facebook</span>
                    📘
                  </Button>
                  <Button 
                    onClick={handleNotImplemented}
                    variant="ghost" 
                    size="icon"
                    className="text-amber-200 hover:text-white hover:bg-amber-800"
                  >
                    <span className="sr-only">Instagram</span>
                    📷
                  </Button>
                  <Button 
                    onClick={handleNotImplemented}
                    variant="ghost" 
                    size="icon"
                    className="text-amber-200 hover:text-white hover:bg-amber-800"
                  >
                    <span className="sr-only">TikTok</span>
                    🎵
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2 text-amber-200">
                  <li><button onClick={() => scrollToSection('productos')} className="hover:text-white transition-colors">Nuestros Productos</button></li>
                  <li><button onClick={() => scrollToSection('nosotros')} className="hover:text-white transition-colors">Sobre Nosotros</button></li>
                  <li><button onClick={() => scrollToSection('galeria')} className="hover:text-white transition-colors">Galería</button></li>
                  <li><button onClick={handleNotImplemented} className="hover:text-white transition-colors">Delivery</button></li>
                  <li><button onClick={handleNotImplemented} className="hover:text-white transition-colors">Eventos</button></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-lg mb-4">Horarios</h4>
                <div className="text-amber-200 space-y-2">
                  <p><span className="font-medium">Lunes - Viernes:</span> 7:00 AM - 10:00 PM</p>
                  <p><span className="font-medium">Sábados:</span> 7:00 AM - 11:00 PM</p>
                  <p><span className="font-medium">Domingos:</span> 8:00 AM - 9:00 PM</p>
                </div>
                <div className="mt-4">
                  <p className="text-amber-200 text-sm">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Av. El Sol 123, Centro Histórico, Cusco
                  </p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-amber-800 mt-8 pt-8 text-center text-amber-200">
              <p>&copy; 2024 Yawarmayo - Emolientería Andina. Todos los derechos reservados.</p>
              <p className="text-sm mt-2">Hecho con ❤️ en el corazón de los Andes</p>
            </div>
          </div>
        </footer>

        <Toaster />
      </div>
    </>
  );
}

export default App;