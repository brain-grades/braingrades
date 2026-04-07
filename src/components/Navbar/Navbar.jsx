
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-outline-variant/20">            <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <a href="/" className="focus:outline-none block">
          <img src="/logo.png" alt="BrainGrades Logo" className="h-14 md:h-16 w-auto object-contain py-1" />
        </a>
      </div>

      <div className="flex items-center gap-6 md:gap-10">
        <div className="hidden md:flex items-center space-x-8">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-on-surface-variant font-semibold hover:text-primary transition-colors text-sm"
          >
            Our Solution
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-on-surface-variant font-semibold hover:text-primary transition-colors text-sm cursor-pointer"
          >
            Request Demo
          </a>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary !px-4 !py-2 md:!px-5 md:!py-2.5 text-xs md:text-sm !rounded-[10px] md:!rounded-[12px] inline-block cursor-pointer"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
    </nav>
  );
}
