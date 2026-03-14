"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "أحمد محمد",
    role: "عميل من الرياض",
    rating: 5,
    text: "تعامل راقي جداً وعمل احترافي. قاموا بتنفيذ ديكور شاشة التلفزيون بشكل رائع وفي وقت قياسي. أنصح الجميع بالتعامل معهم.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  },
  {
    id: 2,
    name: "سارة عبدالله",
    role: "عميلة من جدة",
    rating: 5,
    text: "خدمة ممتازة وجودة عالية في التنفيذ. استخدموا خامات فاخرة والنتيجة كانت أجمل مما توقعت. شكراً ركن الديكور على الإبداع.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: 3,
    name: "خالد العتيبي",
    role: "عميل من الدمام",
    rating: 5,
    text: "أفضل شركة ديكور تعاملت معها. الالتزام بالمواعيد والجودة العالية في العمل جعلتهم الخيار الأول لدي في كل مشاريعي.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
  },
  {
    id: 4,
    name: "نورة السالم",
    role: "عميلة من مكة",
    rating: 5,
    text: "عمل رائع وتصاميم مبتكرة. فريق محترف يفهم احتياجات العميل وينفذ بأعلى معايير الجودة. تجربة رائعة أنصح بها بشدة.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="testimonials" className="section-padding bg-gray-50">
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
            آراء العملاء
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            ماذا يقول <span className="text-gradient">عملاؤنا</span>؟
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            نفخر بثقة عملائنا ونسعى دائماً لتحقيق رضاهم الكامل
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Quote className="w-6 h-6 text-primary" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-secondary text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { number: "+1000", label: "عميل سعيد" },
            { number: "+500", label: "مشروع منجز" },
            { number: "+10", label: "سنوات خبرة" },
            { number: "100%", label: "نسبة رضا العملاء" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-2xl shadow-md"
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}