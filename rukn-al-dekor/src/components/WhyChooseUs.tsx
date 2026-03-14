"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Palette, Award, Gem, Clock } from "lucide-react";

const benefits = [
  {
    icon: Palette,
    title: "تصاميم عصرية",
    description:
      "نقدم أحدث التصاميم العصرية التي تتناسب مع أذواق العملاء المختلفة وتضفي لمسة من الفخامة والجمال",
  },
  {
    icon: Award,
    title: "تنفيذ احترافي",
    description:
      "فريق متخصص من الحرفيين والفنيين يتمتعون بخبرة عالية في تنفيذ جميع أنواع الديكورات الداخلية",
  },
  {
    icon: Gem,
    title: "خامات عالية الجودة",
    description:
      "نستخدم فقط أفضل الخامات والمواد المستوردة والمحلية ذات الجودة العالية لضمان المتانة والجمال",
  },
  {
    icon: Clock,
    title: "سرعة التنفيذ",
    description:
      "نلتزم بالمواعيد المحددة وننفذ المشاريع في أسرع وقت ممكن دون المساس بجودة العمل",
  },
];

export default function WhyChooseUs() {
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
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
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
            لماذا نحن؟
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            ما يميزنا عن <span className="text-gradient">الآخرين</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            نسعى دائماً لتقديم الأفضل لعملائنا من خلال مجموعة من المميزات التي
            تجعلنا الخيار الأمثل
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-gray-100"
            >
              {/* Icon Container */}
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 bg-primary/10 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-300" />
                <div className="relative w-full h-full bg-gradient-to-br from-primary to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {benefit.description}
              </p>

              {/* Number Badge */}
              <div className="absolute top-6 left-6 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-600 p-8 md:p-12"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-right">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                هل ترغب في تحويل منزلك؟
              </h3>
              <p className="text-white/80">
                تواصل معنا الآن واحصل على استشارة مجانية
              </p>
            </div>
            <motion.a
              href="https://wa.me/966500000000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              احصل على عرض سعر
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}