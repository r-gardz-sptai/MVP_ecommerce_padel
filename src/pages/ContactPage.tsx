import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle,
  Instagram,
  Facebook,
  Twitter,
  Linkedin,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { WhatsAppWidget } from '@/components/common/WhatsAppWidget';
import { useToast } from '@/hooks/use-toast';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Correo electrónico inválido';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    } else if (!/^\+?[\d\s-()]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Número de teléfono inválido';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: 'Error en el formulario',
        description: 'Por favor corrige los errores antes de enviar.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast({
      title: '¡Mensaje enviado con éxito!',
      description: 'Nos pondremos en contacto contigo pronto.',
    });

    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Ubicación',
      content: 'Av. Paseo de la Reforma 505',
      subtitle: 'Cuauhtémoc, CDMX 06500, México',
      link: 'https://maps.google.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Teléfono',
      content: '+52 55 8765 4321',
      subtitle: 'Lun - Vie: 9:00 - 19:00',
      link: 'tel:+525587654321',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'contacto@padelpro.mx',
      subtitle: 'Respuesta en 24 horas',
      link: 'mailto:contacto@padelpro.mx',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: '+52 55 9876 5432',
      subtitle: 'Respuesta inmediata',
      link: 'https://wa.me/525598765432',
      color: 'from-[#25D366] to-[#128C7E]',
    },
  ];

  const socialLinks = [
    { icon: Instagram, link: 'https://instagram.com/padelpro', color: 'hover:text-pink-500' },
    { icon: Facebook, link: 'https://facebook.com/padelpro', color: 'hover:text-blue-600' },
    { icon: Twitter, link: 'https://twitter.com/padelpro', color: 'hover:text-sky-500' },
    { icon: Linkedin, link: 'https://linkedin.com/company/padelpro', color: 'hover:text-blue-700' },
  ];

  const faqs = [
    { q: '¿Cuánto tarda el envío?', a: '2-5 días hábiles' },
    { q: '¿Aceptan devoluciones?', a: 'Sí, hasta 30 días' },
    { q: '¿Tienen tienda física?', a: 'Sí, visítanos en CDMX' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 lg:pb-0">
        {/* Hero Section */}
        <section className="relative h-[40vh] lg:h-[50vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-primary/20" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-20" />
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative text-center text-background px-4 z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-block mb-6"
            >
              <div className="w-20 h-20 bg-background/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-background/20">
                <Mail className="w-10 h-10 text-background" />
              </div>
            </motion.div>
            <h1 className="font-display text-5xl lg:text-7xl mb-4 tracking-tight">
              CONTÁCTANOS
            </h1>
            <p className="text-background/80 text-lg lg:text-xl max-w-2xl mx-auto">
              Estamos aquí para responder todas tus preguntas sobre nuestros productos de pádel
            </p>
          </motion.div>
        </section>

        <div className="container mx-auto px-4 py-16 lg:py-24">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          >
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : undefined}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative bg-card rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-border/50"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                <p className="text-foreground font-medium mb-1">{info.content}</p>
                <p className="text-muted-foreground text-sm">{info.subtitle}</p>
                
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Send className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form - Takes 3 columns */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-3xl p-8 lg:p-10 shadow-xl border border-border/50">
                <div className="mb-8">
                  <h2 className="font-display text-3xl lg:text-4xl mb-3">
                    Envíanos un mensaje
                  </h2>
                  <p className="text-muted-foreground">
                    Completa el formulario y nos pondremos en contacto contigo lo antes posible
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium">
                        Nombre *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-3.5 bg-background border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                            errors.name
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-border focus:border-primary'
                          }`}
                          placeholder="Juan Pérez"
                        />
                        {errors.name && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          </div>
                        )}
                      </div>
                      {errors.name && (
                        <p className="text-sm text-red-500 flex items-center gap-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium">
                        Correo electrónico *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3.5 bg-background border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                            errors.email
                              ? 'border-red-500 focus:border-red-500'
                              : 'border-border focus:border-primary'
                          }`}
                          placeholder="juan@ejemplo.com"
                        />
                        {errors.email && (
                          <div className="absolute right-3 top-1/2 -translate-y-1/2">
                            <AlertCircle className="w-5 h-5 text-red-500" />
                          </div>
                        )}
                      </div>
                      {errors.email && (
                        <p className="text-sm text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-sm font-medium">
                      Número de teléfono *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3.5 bg-background border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-border focus:border-primary'
                        }`}
                        placeholder="+52 55 1234 5678"
                      />
                      {errors.phone && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        </div>
                      )}
                    </div>
                    {errors.phone && (
                      <p className="text-sm text-red-500">{errors.phone}</p>
                    )}
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium">
                      Comentario *
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className={`w-full px-4 py-3.5 bg-background border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none transition-all ${
                          errors.message
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-border focus:border-primary'
                        }`}
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                      />
                      {errors.message && (
                        <div className="absolute right-3 top-3">
                          <AlertCircle className="w-5 h-5 text-red-500" />
                        </div>
                      )}
                    </div>
                    {errors.message && (
                      <p className="text-sm text-red-500">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-foreground text-background py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-3 hover:bg-foreground/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                        ENVIANDO...
                      </>
                    ) : (
                      <>
                        ENVIAR
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>

                  <p className="text-sm text-muted-foreground text-center">
                    Al enviar este formulario, aceptas nuestra política de privacidad
                  </p>
                </form>
              </div>
            </motion.div>

            {/* Sidebar - Takes 2 columns */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Business Hours */}
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Horario de atención</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Lunes - Viernes</span>
                    <span className="font-medium">9:00 - 19:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Sábado</span>
                    <span className="font-medium">10:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-muted-foreground">Domingo</span>
                    <span className="font-medium text-red-500">Cerrado</span>
                  </div>
                </div>
              </div>

              {/* Quick FAQs */}
              <div className="bg-card rounded-2xl p-6 shadow-lg border border-border/50">
                <h3 className="font-semibold text-lg mb-4">Preguntas frecuentes</h3>
                <div className="space-y-3">
                  {faqs.map((faq, index) => (
                    <div key={index} className="flex items-start gap-3 py-2">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm">{faq.q}</p>
                        <p className="text-muted-foreground text-sm">{faq.a}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-6 border border-primary/20">
                <h3 className="font-semibold text-lg mb-4">Síguenos</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Mantente al día con nuestras últimas novedades y ofertas
                </p>
                <div className="flex gap-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-12 h-12 rounded-xl bg-background flex items-center justify-center transition-colors shadow-md hover:shadow-lg ${social.color}`}
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/525598765432"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl p-6 text-white shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0">
                    <MessageCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      ¿Necesitas ayuda inmediata?
                    </h3>
                    <p className="text-white/90 text-sm mb-2">
                      Chatea con nosotros por WhatsApp
                    </p>
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <span>Iniciar chat</span>
                      <Send className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.a>
            </motion.div>
          </div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20"
          >
            <div className="text-center mb-10">
              <h2 className="font-display text-3xl lg:text-4xl mb-3">Encuéntranos</h2>
              <p className="text-muted-foreground">
                Visita nuestra tienda física en el corazón de la Ciudad de México
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/50 h-[400px] lg:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.4267622!2d-99.1674695!3d19.4327622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1ff35f5bd1563%3A0x6c366f0e2de02ff7!2sAv.%20Paseo%20de%20la%20Reforma%2C%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1ses!2smx!4v1699999999999!5m2!1ses!2smx"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
      <MobileNav />
      <CartDrawer />
      <WhatsAppWidget />
    </div>
  );
};

export default ContactPage;