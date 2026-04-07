import homeData from '../../data/home.json';
import { HiArrowRight, HiUsers } from 'react-icons/hi';
import { MdOutlineBusiness } from 'react-icons/md';
import { motion } from 'motion/react';
import AnimatedCounter from '../ui/AnimatedCounter';
import { Highlighter } from '../ui/highlighter';
import { Lens } from '../ui/lens';

export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-40"></div>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary-fixed/30 rounded-full blur-[120px]"
        />
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 border border-green-200 rounded-full shiny-pill">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-label-md relative z-10">{homeData.badge}</span>
          </div>

          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 font-outfit tracking-tight">
              <span className="text-blue-950">Brain</span>
              <span className="text-blue-400">Gr</span>
              <span className="text-blue-950">ades</span>
            </h1>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-on-surface leading-tight">
              {homeData.headline.split('Personalized AI Insights').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <Highlighter action="highlight" color="#87CEFA" isView={true} delay={800}>
                      <span className="text-primary italic">Personalized AI Insights</span>
                    </Highlighter>
                  )}
                </span>
              ))}
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed"
          >
            {homeData.subheadline.split('pioneering AI solutions').map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <Highlighter action="highlight" color="#a7f3d0" isView={true} delay={1000}>
                    <span className="text-on-surface font-semibold">pioneering AI solutions</span>
                  </Highlighter>
                )}
              </span>
            ))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-4"
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary text-lg group cursor-pointer"
            >
              {homeData.ctaText}
              <HiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 w-full lg:w-1/2 relative mt-12 lg:mt-0"
        >
          {/* Custom Frame Outer */}
          <div
            className="relative z-10 p-4 md:p-6 bg-surface-lowest/80 backdrop-blur-md border border-blue-200/60 shadow-2xl group"
            style={{ clipPath: 'polygon(0 0, calc(100% - 40px) 0, 100% 40px, 100% 100%, 40px 100%, 0 calc(100% - 40px))' }}
          >
            {/* Decorative Corner Accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-blue-500/40"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-blue-500/40"></div>

            {/* Inner Full Rectangle Image */}
            <div className="aspect-video rounded-lg overflow-hidden relative shadow-inner bg-surface">
              <Lens zoomFactor={2} lensSize={150} isStatic={false} ariaLabel="Zoom Area">
                <img
                  src={homeData.heroImage}
                  alt="Dashboard Preview"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </Lens>
              {/* Subtle screen glare/overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none"></div>
              <div className="absolute inset-0 border border-black/10 rounded-lg pointer-events-none"></div>
            </div>
          </div>

          {/* Decorative background blobs */}
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary-fixed rounded-full blur-3xl -z-0 opacity-50"></div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0"></div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mt-20 md:mt-32 bg-surface-low rounded-[24px] py-8 md:py-12 px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 ghost-border relative overflow-hidden"
      >
        <div className="text-center lg:text-left max-w-lg relative z-10">
          <h3 className="text-2xl md:text-3xl font-bold text-on-surface mb-3 font-outfit">
            Trusted by Educational Institutions
          </h3>
          <p className="text-on-surface-variant text-base md:text-lg">
            Join leading schools transforming education with AI
          </p>
        </div>

        <div className="flex flex-wrap justify-center lg:justify-end gap-8 md:gap-12 relative z-10">
          {homeData.stats.map((stat, index) => {
            const Icon = index === 0 ? MdOutlineBusiness : HiUsers;
            const colorClass = index === 0 ? "text-blue-600" : "text-green-600";
            const bgColorClass = index === 0 ? "bg-blue-100" : "bg-green-100";
            const borderColorClass = index === 0 ? "border-blue-200" : "border-green-200";

            return (
              <div key={index} className="flex items-center gap-4 md:gap-5">
                <div className={`p-4 rounded-2xl ${bgColorClass} ${colorClass} shrink-0`}>
                  <Icon className="w-8 h-8 md:w-10 md:h-10" />
                </div>
                <div className={`flex flex-col text-left border-l-2 ${borderColorClass} pl-4 md:pl-5 py-1`}>
                  <p className={`text-3xl md:text-4xl font-extrabold ${colorClass} mb-1`}>
                    <AnimatedCounter text={stat.value} />
                  </p>
                  <p className="text-label-md font-medium text-on-surface-variant">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
