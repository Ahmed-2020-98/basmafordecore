"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Monitor,
  Palette,
  Layers,
  Sparkles,
  Lightbulb,
  Grid3X3,
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "ديكور الشاشات",
    description:
      "تصاميم عصرية لديكورات التلفزيون باستخدام أحدث الخامات والتقنيات",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    icon: Layers,
    title: "بديل الخشب",
    description: "ألواح بديل الخشب الفاخرة بأشكال وألوان متنوعة تناسب كل الأذواق",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    icon: Grid3X3,
    title: "ألواح PVC",
    description: "ألواح PVC عالية الجودة مقاومة للرطوبة والحرارة وسهلة التنظيف",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
  },
  {
    icon: Sparkles,
    title: "مرايا ديكور",
    description: "مرايات مودرن بتصاميم فريدة تضيف إضاءة واتساعاً للمساحات",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80",
  },
  {
    icon: Palette,
    title: "تصميم جدران مودرن",
    description: "تصاميم جدارية عصرية تناسب جميع الأذواق والمساحات",
    image:
      "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=600&q=80",
  },
  {
    icon: Lightbulb,
    title: "إضاءة مخفية",
    description: "تصاميم إضاءة LED مخفية تضفي جواً راقياً وفخماً للمكان",
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&q=80",
  },
];

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm tracking-wide mb-4">
            خدماتنا
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            نقدم لك <span className="text-gradient">أفضل الخدمات</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            نحن نقدم مجموعة متكاملة من خدمات الديكور الداخلي بأعلى معايير الجودة
            والاحترافية
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 right-4 w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/30 rounded-3xl transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}