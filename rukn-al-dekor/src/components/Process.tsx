"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Camera, LayoutTemplate, Calculator, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Camera,
    number: "01",
    title: "إرسال صورة المكان",
    description:
      "أرسل لنا صور للمكان المراد تنفيذ الديكور فيه، مع ذكر المقاسات التقريبية",
  },
  {
    icon: LayoutTemplate,
    number: "02",
    title: "اختيار التصميم",
    description:
      "سنقدم لك عدة تصاميم مقترحة تناسب ميزانيتك وذوقك، يمكنك اختيار ما يناسبك",
  },
  {
    icon: Calculator,
    number: "03",
    title: "تحديد السعر",
    description:
      "نحدد السعر النهائي للمشروع بعد اختيار التصميم والمواد المستخدمة",
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "التنفيذ",
    description:
      "نبدأ بتنفيذ المشروع في الوقت المحدد مع ضمان جودة العمل والالتزام بالمواعيد",
  },
];

export default function Process() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="process" className="section-padding bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-wood/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-primary font-semibold text-sm tracking-wide mb-4">
            خطوات العمل
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
            كيف <span className="text-gradient">نبدأ</span> العمل؟
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            نتبع خطوات منظمة وواضحة لضمان رضاك الكامل عن النتيجة النهائية
          </p>
        </motion.div>

        {/* Process Steps */}
        <div ref={ref} className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="group bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl transition-all duration-500 border border-gray-100 h-full">
                  {/* Step Number & Icon */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-primary-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow for desktop (except last item) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-24 -left-4 w-8 h-8 text-primary/30">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-6 py-3 rounded-full">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">
              نضمن لك جودة العمل ورضاك التام عن النتيجة
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}