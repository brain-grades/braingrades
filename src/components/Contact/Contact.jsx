import contactData from '../../data/contact.json';
import { HiCheckCircle, HiXCircle } from 'react-icons/hi';
import { motion, AnimatePresence } from 'motion/react';
import { Highlighter } from '../ui/highlighter';
import { useState, useEffect } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    schoolName: '',
    contactPerson: '',
    email: '',
    countryCode: '+91',
    phone: '',
    numStudents: 'Under 200'
  });

  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.schoolName.trim()) newErrors.schoolName = 'School name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';

    // Stricter email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email (e.g., name@example.com)';
    }

    // Phone validation: exactly 10 digits
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length !== 10) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const fullPhoneNumber = `${formData.countryCode}${formData.phone}`;
      console.log('Form Submitted Successfully:', { ...formData, fullPhone: fullPhoneNumber });
      setShowToast(true);
      // Reset form
      setFormData({
        schoolName: '',
        contactPerson: '',
        email: '',
        countryCode: '+91',
        phone: '',
        numStudents: 'Under 200'
      });
      setErrors({});
    }
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Special handling for phone to only allow digits
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData(prev => ({ ...prev, [name]: digitsOnly }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const countryCodes = [
    { code: '+91', label: 'IN (+91)' },
    { code: '+1', label: 'US (+1)' },
    { code: '+44', label: 'UK (+44)' },
    { code: '+971', label: 'UAE (+971)' },
    { code: '+65', label: 'SG (+65)' },
    { code: '+61', label: 'AU (+61)' },
  ];

  return (
    <>
      {/* Custom Toast Notification - Moved to top level */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] w-[92%] max-w-md"
          >
            <div className="bg-white border border-green-200 shadow-2xl rounded-2xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                <HiCheckCircle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-on-surface font-bold text-sm">Request Submitted!</p>
                <p className="text-on-surface-variant text-xs">Please wait until our team reaches out to you.</p>
              </div>
              <button
                onClick={() => setShowToast(false)}
                className="text-on-surface-variant hover:text-on-surface transition-colors p-1"
              >
                <HiXCircle className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="contact" className="py-20 md:py-32 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden relative">

        <div className="bg-white rounded-[24px] md:rounded-[32px] p-6 md:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative overflow-hidden">

          {/* Clean minimal background accent */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-blue-50/50 to-transparent pointer-events-none"></div>

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:w-1/2 relative z-10"
          >
            <h2 className="text-[2.5rem] md:text-[3rem] leading-tight font-extrabold mb-6 text-on-surface">
              {contactData.title}
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8 md:mb-12 leading-relaxed">
              {contactData.description.split('tailor our AI solutions').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <Highlighter action="highlight" color="#87CEFA" isView={true} delay={800}>
                      <span className="text-on-surface font-semibold">tailor our AI solutions</span>
                    </Highlighter>
                  )}
                </span>
              ))}
            </p>

            <div className="space-y-4 md:space-y-6">
              {contactData.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-primary shrink-0">
                    <HiCheckCircle className="w-6 h-6" />
                  </div>
                  <span className="text-base md:text-lg font-bold text-on-surface">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:w-1/2 w-full relative z-10"
          >
            <div className="bg-surface-low p-6 md:p-10 rounded-[20px] md:rounded-[24px] ghost-border w-full">
              <form className="space-y-6" onSubmit={handleSubmit}>

                <div className="space-y-2">
                  <label className="text-label-md ml-1">School Name</label>
                  <input
                    type="text"
                    name="schoolName"
                    value={formData.schoolName}
                    onChange={handleChange}
                    placeholder="Braingrades Academy"
                    className={`w-full bg-surface-lowest border ${errors.schoolName ? 'border-red-400' : 'border-transparent'} rounded-[12px] md:rounded-[16px] px-5 h-[48px] md:h-[56px] focus:border-primary focus:ring-0 transition-all outline-none text-on-surface placeholder:text-on-surface-variant/50 shadow-sm text-sm md:text-base`}
                  />
                  {errors.schoolName && (
                    <p className="text-xs text-red-500 ml-1 font-medium">{errors.schoolName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-label-md ml-1">Contact Person</label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      className={`w-full bg-surface-lowest border ${errors.contactPerson ? 'border-red-400' : 'border-transparent'} rounded-[12px] md:rounded-[16px] px-5 h-[48px] md:h-[56px] focus:border-primary focus:ring-0 transition-all outline-none text-on-surface placeholder:text-on-surface-variant/50 shadow-sm text-sm md:text-base`}
                    />
                    {errors.contactPerson && (
                      <p className="text-xs text-red-500 ml-1 font-medium">{errors.contactPerson}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md ml-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@school.edu"
                      className={`w-full bg-surface-lowest border ${errors.email ? 'border-red-400' : 'border-transparent'} rounded-[12px] md:rounded-[16px] px-5 h-[48px] md:h-[56px] focus:border-primary focus:ring-0 transition-all outline-none text-on-surface placeholder:text-on-surface-variant/50 shadow-sm text-sm md:text-base`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 ml-1 font-medium">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-label-md ml-1">Phone Number</label>
                    <div className="flex gap-2">
                      <div className="relative shrink-0 flex h-[48px] md:h-[56px]">
                        <select
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-[68px] md:w-24 bg-surface-lowest border border-transparent rounded-[12px] md:rounded-[16px] pl-2 pr-5 focus:border-primary focus:ring-0 transition-all outline-none appearance-none text-on-surface shadow-sm cursor-pointer text-xs md:text-sm h-full"
                        >
                          {countryCodes.map(c => (
                            <option key={c.code} value={c.code}>{c.code}</option>
                          ))}
                        </select>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className={`flex-1 min-w-0 bg-surface-lowest border ${errors.phone ? 'border-red-400' : 'border-transparent'} rounded-[12px] md:rounded-[16px] px-4 md:px-5 h-[48px] md:h-[56px] focus:border-primary focus:ring-0 transition-all outline-none text-on-surface placeholder:text-on-surface-variant/50 shadow-sm text-sm md:text-base`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-xs text-red-500 ml-1 font-medium">{errors.phone}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md ml-1">Number of Students</label>
                    <div className="relative h-[48px] md:h-[56px]">
                      <select
                        name="numStudents"
                        value={formData.numStudents}
                        onChange={handleChange}
                        className="w-full bg-surface-lowest border border-transparent rounded-[12px] md:rounded-[16px] px-4 md:px-5 focus:border-primary focus:ring-0 transition-all outline-none appearance-none text-on-surface shadow-sm cursor-pointer text-sm md:text-base h-full"
                      >
                        <option>Under 200</option>
                        <option>200 - 1,000</option>
                        <option>1,000+</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full mt-4 text-lg cursor-pointer">
                  Submit Request
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}
