import footerData from '../../data/footer.json';
import { HiOutlineLocationMarker, HiOutlineMail } from 'react-icons/hi';
import { FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer
      className="w-full py-12 md:py-20 px-4 md:px-8 text-on-surface mt-12 md:mt-20"
      style={{ background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)' }}
    >
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-16">
          {/* Brand & Description */}
          <div className="lg:w-1/3">
            <div className="mb-6 flex items-center gap-2">
              <img src="/logo.png" alt="BrainGrades Logo" className="h-16 md:h-24 w-auto object-contain" />
            </div>
            <p className="text-on-surface-variant leading-relaxed">
              {footerData.description}
            </p>
          </div>

          {/* Get in Touch */}
          <div className="lg:w-1/3 space-y-8">
            <h4 className="font-bold text-lg text-on-surface">Get in Touch</h4>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <HiOutlineLocationMarker className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h5 className="font-semibold mb-1 text-on-surface">{footerData.contact.visitUs.title}</h5>
                  <p className="text-on-surface-variant whitespace-pre-line">
                    {footerData.contact.visitUs.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <HiOutlineMail className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h5 className="font-semibold mb-1 text-on-surface">{footerData.contact.emailUs.title}</h5>
                  <a href={`mailto:${footerData.contact.emailUs.email}`} className="text-on-surface-variant hover:text-blue-600 transition-colors">
                    {footerData.contact.emailUs.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaLinkedin className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h5 className="font-semibold mb-1 text-on-surface">LinkedIn</h5>
                  <a
                    href={`${footerData.contact.social.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-surface-variant hover:text-blue-600 transition-colors"
                  >
                    Connect with us
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:w-1/4 space-y-8">
            {Object.entries(footerData.links).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="font-bold text-lg text-on-surface">{category}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-on-surface-variant hover:text-blue-600 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-8">
            <a href="#" className="text-sm text-on-surface-variant hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="text-sm text-on-surface-variant hover:text-blue-600 transition-colors">Terms</a>
          </div>

          <div className="text-sm text-on-surface-variant text-center md:text-left">
            {footerData.copyright}
          </div>
        </div>

      </div>
    </footer>
  );
}
