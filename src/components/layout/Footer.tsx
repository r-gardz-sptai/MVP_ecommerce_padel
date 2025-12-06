import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  shop: [
    { name: 'Hombre', href: '/categoria/hombre' },
    { name: 'Mujer', href: '/categoria/mujer' },
    { name: 'Nuevos', href: '/categoria/nuevos' },
    { name: 'Sale', href: '/categoria/sale' },
    { name: 'Colecciones', href: '/colecciones' },
  ],
  help: [
    { name: 'Contacto', href: '/contacto' },
    { name: 'Envíos', href: '/envios' },
    { name: 'Devoluciones', href: '/devoluciones' },
    { name: 'Guía de tallas', href: '/guia-tallas' },
    { name: 'FAQ', href: '/faq' },
  ],
  company: [
    { name: 'Sobre Nosotros', href: '/nosotros' },
    { name: 'Sostenibilidad', href: '/sostenibilidad' },
    { name: 'Carreras', href: '/carreras' },
    { name: 'Prensa', href: '/prensa' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Youtube, href: 'https://youtube.com', label: 'Youtube' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h3 className="font-display text-4xl lg:text-5xl text-primary-foreground mb-4">
              ÚNETE A LA COMUNIDAD
            </h3>
            <p className="text-primary-foreground/80 mb-8">
              Suscríbete para recibir ofertas exclusivas, novedades y un 10% de descuento en tu primera compra.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-6 py-4 bg-primary-foreground text-foreground rounded-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-8 py-4 bg-foreground text-background font-semibold rounded-sm hover:bg-foreground/90 transition-colors"
              >
                SUSCRIBIR
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-block mb-6">
                <span className="font-display text-3xl">
                  <span className="text-primary">PADEL</span>ECOMMERCE
                </span>
              </Link>
              <p className="text-background/70 mb-6 max-w-sm">
                Ropa deportiva premium para pádel. Diseñada en México con tecnología de vanguardia para atletas que exigen lo mejor.
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="font-semibold text-lg mb-6">Tienda</h4>
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-background/70 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Help Links */}
            <div>
              <h4 className="font-semibold text-lg mb-6">Ayuda</h4>
              <ul className="space-y-3">
                {footerLinks.help.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-background/70 hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-lg mb-6">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-background/70">
                    Av. Reforma 234, Col. Juárez, CDMX 06600
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a href="tel:+525512345678" className="text-background/70 hover:text-primary transition-colors">
                    +52 55 1234 5678
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <a href="mailto:hola@padelecommerce.mx" className="text-background/70 hover:text-primary transition-colors">
                    hola@padelecommerce.mx
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/50 text-sm">
              © 2024 Padel Ecommerce. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacidad" className="text-background/50 hover:text-background transition-colors">
                Privacidad
              </Link>
              <Link to="/terminos" className="text-background/50 hover:text-background transition-colors">
                Términos
              </Link>
              <Link to="/cookies" className="text-background/50 hover:text-background transition-colors">
                Cookies
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <img src="https://cdn-icons-png.flaticon.com/128/349/349221.png" alt="Visa" className="h-6 opacity-50" />
              <img src="https://cdn-icons-png.flaticon.com/128/349/349228.png" alt="Mastercard" className="h-6 opacity-50" />
              <img src="https://cdn-icons-png.flaticon.com/128/349/349230.png" alt="Amex" className="h-6 opacity-50" />
              <img src="https://cdn-icons-png.flaticon.com/128/349/349241.png" alt="PayPal" className="h-6 opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
