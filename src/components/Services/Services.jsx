import servicesData from '../../data/services.json';
import { motion } from 'motion/react';
import { Highlighter } from '../ui/highlighter';
import { useState } from 'react';
import {
  HiOutlineViewGrid,
  HiOutlineChip,
  HiOutlineUserAdd,
  HiOutlineDocumentText,
  HiOutlineQuestionMarkCircle,
  HiOutlineGlobeAlt,
  HiOutlineCalendar,
  HiOutlineCreditCard,
  HiOutlineVideoCamera
} from 'react-icons/hi';

const iconMap = {
  LayoutDashboard: HiOutlineViewGrid,
  Bot: HiOutlineChip,
  UserPlus: HiOutlineUserAdd,
  FileText: HiOutlineDocumentText,
  HelpCircle: HiOutlineQuestionMarkCircle,
  Globe: HiOutlineGlobeAlt,
  Calendar: HiOutlineCalendar,
  CreditCard: HiOutlineCreditCard,
  Video: HiOutlineVideoCamera
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

function ServiceCard({ item, index }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const IconComponent = iconMap[item.icon];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  let isColored = true;
  let bgClass = '';

  if (item.id === 1) {
    bgClass = 'bg-gradient-to-br from-white-50 to-yellow-100';
  } else if (item.id === 6) {
    bgClass = 'bg-gradient-to-br from-white  to-sky-100';
  } else if (item.id === 8) {
    bgClass = 'bg-gradient-to-br from-white-50 to-green-100';
  } else {
    isColored = false;
    bgClass = '';
  }

  const iconColors = [
    "text-blue-600 bg-blue-100",
    "text-purple-600 bg-purple-100",
    "text-pink-600 bg-pink-100",
    "text-amber-600 bg-amber-100",
    "text-emerald-600 bg-emerald-100",
    "text-cyan-600 bg-cyan-100",
    "text-indigo-600 bg-indigo-100"
  ];

  const iconTheme = iconColors[index % iconColors.length];
  const titleColor = isColored ? "text-black" : "text-on-surface";
  const descColor = isColored ? "text-black" : "text-on-surface-variant";
  const spotlightColor = isColored ? "rgba(255,255,255,0.15)" : "rgba(59,130,246,0.12)";
  const borderTheme = isColored ? "border-white/20 group-hover:border-white/40" : "border-blue-200/60 group-hover:border-blue-400/80";
  const cornerTheme = isColored ? "border-white/30" : "border-blue-500/40";

  const cardClass = item.type === 'highlight' ? 'bento-card-highlight' : 'bento-card';
  const baseCardClass = `${cardClass} h-full ${bgClass}`;

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative drop-shadow-md group cursor-pointer flex flex-col h-full"
      onMouseMove={handleMouseMove}
    >
      <div className={`${baseCardClass} ${borderTheme} transition-colors duration-300`}>
        {/* Spotlight Hover Effect */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100 z-0"
          style={{
            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, ${spotlightColor}, transparent 40%)`,
          }}
        />

        <div className="mb-4 relative z-10">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${iconTheme}`}>
            {IconComponent && (
              <IconComponent className="w-5 h-5" />
            )}
          </div>
          <h3 className={`text-lg font-bold mb-2 ${titleColor}`}>
            {item.title}
          </h3>
          <p className={`text-xs md:text-sm leading-relaxed ${descColor}`}>
            {item.description}
          </p>
        </div>

        {item.image && (
          <div className={`rounded-lg overflow-hidden h-32 mt-auto relative z-10 group-hover:shadow-md transition-shadow duration-300 ${isColored ? 'border border-white/10' : ''}`}>
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Decorative Corner Accents */}
        <div className={`absolute top-0 left-0 w-6 h-6 border-t-[3px] border-l-[3px] ${cornerTheme}`}></div>
        <div className={`absolute bottom-0 right-0 w-6 h-6 border-b-[3px] border-r-[3px] ${cornerTheme}`}></div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 px-4 md:px-8 bg-surface-low">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-20 max-w-3xl mx-auto"
        ><div className="inline-block mb-4">
            <span className="px-5 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-purple-200 via-purple-300 to-purple-200 text-purple-800 shadow-sm">
              Our Powerful Solution
            </span>
          </div>
          <h2 className="text-[2.5rem] md:text-[3rem] leading-tight font-extrabold text-on-surface mb-6">
            {servicesData.sectionTitle}
          </h2>
          <p className="text-body-lg text-on-surface-variant leading-relaxed">
            {servicesData.sectionDescription.split('streamline institutional management').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <Highlighter action="underline" color="#FF9800" isView={true} delay={800}>
                    <span className="text-on-surface font-semibold">streamline institutional management</span>
                  </Highlighter>
                )}
              </span>
            ))}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          {servicesData.bentoItems.map((item, index) => (
            <ServiceCard key={item.id} item={item} index={index} />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
