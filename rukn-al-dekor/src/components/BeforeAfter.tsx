"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

const beforeAfterItems = [
  {
    id: 1,
    title: "تحول جذري لغرفة المعيشة",
    description: "تم تحويل الجدار العادي إلى تحفة فنية باستخدام بديل الخشب والإضاءة المخفية",
    beforeImage: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
  },
  {
    id: 2,
    title: "ديكور شاشة تلفزيون مودرن",
    description: "تحويل كامل للجدار بإضافة ديكور شاشة جبس بورد مع إضاءة LED",
    beforeImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 3,
    title: "غرفة نوم عصرية",
    description: "إضافة بديل الخشب ومرايا الديكور لإضفاء لمسة فاخرة",
    beforeImage: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
  },
];

export default function BeforeAfter() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="section-padding bg-secondary">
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
            قبل وبعد
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            شاهد <span className="text-gradient">الفرق بنفسك</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            نقدم لك أمثلة حقيقية من أعمالنا تظهر التحول الرائع قبل وبعد التنفيذ
          </p>
        </motion.div>

        {/* Before/After Sliders */}
        <div ref={ref} className="space-y-16">
          {beforeAfterItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:rtl-grid" : ""
              }`}
            >
              {/* Slider */}
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <ReactCompareSlider
                    itemOne={
                      <ReactCompareSliderImage
                        src={item.beforeImage}
                        alt="Before"
                        style={{ objectFit: "cover", height: "100%" }}
                      />
                    }
                    itemTwo={
                      <ReactCompareSliderImage
                        src={item.afterImage}
                        alt="After"
                        style={{ objectFit: "cover", height: "100%" }}
                      />
                    }
                    style={{ height: 400 }}
                    className="w-full"
                  />
                  
                  {/* Labels */}
                  <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium">
                    بعد
                  </div>
                  <div className="absolute top-4 left-4 bg-gray-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                    قبل
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                >
                  <span className="text-primary font-medium text-sm">
                    مشروع {index + 1}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-gray-300 text-sm">جودة عالية</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-gray-300 text-sm">تنفيذ احترافي</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <span className="text-gray-300 text-sm">ضمان شامل</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}