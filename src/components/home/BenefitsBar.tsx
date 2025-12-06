import { motion } from 'framer-motion';
import { Truck, RefreshCw, Shield, Award } from 'lucide-react';

const benefits = [
  {
    icon: Truck,
    title: 'Envío Gratis',
    description: 'En pedidos +$1,500 MXN',
  },
  {
    icon: RefreshCw,
    title: 'Devoluciones Fáciles',
    description: '30 días sin preguntas',
  },
  {
    icon: Shield,
    title: 'Pago Seguro',
    description: 'Encriptación SSL',
  },
  {
    icon: Award,
    title: 'Calidad Premium',
    description: 'Garantía de por vida',
  },
];

export const BenefitsBar = () => {
  return (
    <section className="bg-muted py-6 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex lg:grid lg:grid-cols-4 gap-8 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 min-w-[250px] lg:min-w-0"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
