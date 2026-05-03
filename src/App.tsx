import { motion } from 'framer-motion';
const navLinks = [
  { name: 'Home', hasDropdown: true },
  { name: 'Services', hasDropdown: true },
  { name: 'Industries', hasDropdown: true },
  { name: 'About', hasDropdown: true },
  { name: 'Insights', hasDropdown: false },
];

const cards = [
  { title: 'Information Technology' },
  { title: 'Manufacturing' },
  { title: 'BPO' },
];

const services = [
  {
    title: 'Information Technology',
    image: '/IT services.jpg',
  },
  {
    title: 'Manufacturing',
    image: '/Manufacturing.jpg',
  },
  {
    title: 'BPO',
    image: '/BPO.jpg',
  },
];

export default function App() {

  return (
    <main className="min-h-screen font-sans text-[#0f0f0f] bg-[#e1e1e1]">
      <section className="relative flex flex-col min-h-screen overflow-hidden px-10 py-8 bg-[#0f0f0f] text-[#e1e1e1]">
        {/* Background Image */}
        <motion.div
          initial={{ scale: 1.05, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/blog-img6.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0f0f0f]/90 via-[#0f0f0f]/70 to-transparent" />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0f0f0f]/90 via-[#0f0f0f]/30 to-transparent" />

        {/* Header */}
        <motion.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10 flex items-center justify-between w-full mx-auto"
        >
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-10 h-10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-9 h-9 text-[#b2b2b2]" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <path d="M16.5 16.5L21 21" strokeLinecap="round" />
                <text x="11" y="16" fontSize="14" fontWeight="600" textAnchor="middle" fill="currentColor" stroke="none">J</text>
              </svg>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xl font-bold tracking-[0.15em] text-[#e1e1e1] leading-none uppercase">JOBSLY</span>
            </div>
          </a>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-10 text-sm font-medium">
            {navLinks.map((link) => (
              <a key={link.name} href="#" className="flex items-center gap-1.5 text-[#b2b2b2] transition-colors hover:text-[#e1e1e1]">
                {link.name}
                {link.hasDropdown && (
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 opacity-70">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                )}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center w-11 h-11 bg-[#2e2e2e] text-[#e1e1e1] rounded-full transition-transform hover:scale-105">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth={2}>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <button className="px-6 py-2.5 text-sm font-semibold text-[#0f0f0f] bg-[#e1e1e1] rounded-full transition-colors hover:bg-[#2e2e2e]">
              Contact Us
            </button>
          </div>
        </motion.header>

        {/* Main Content */}
        <div className="relative z-10 flex flex-col justify-center flex-1 w-full mx-auto mt-24 lg:mt-32">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.2 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-5xl font-semibold leading-[1.1] tracking-tight text-[#e1e1e1]">
              Your Trusted
              <span className="inline-flex items-center align-middle ml-6 mb-2">
                <span className="w-32 h-[3px] bg-[#e1e1e1]"></span>
              </span>
              <br />
              Consulting Partner
            </h1>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
              className="flex items-center gap-4 mt-12"
            >
              <button className="px-6 py-3.5 text-base font-semibold text-[#0f0f0f] bg-[#e1e1e1] rounded-full transition-colors hover:bg-[#c3c3c3]">
                Free Consultation
              </button>
              <button className="flex items-center justify-center w-14 h-14 bg-[#e1e1e1] text-[#0f0f0f] rounded-full transition-transform hover:scale-105">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6 -rotate-45" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7" />
                </svg>
              </button>
            </motion.div>

            {/* Search Box */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.5 }}
              className="mt-12 flex items-center bg-[#2e2e2e]/80 backdrop-blur-md p-2 rounded-full max-w-2xl"
            >
              <div className="flex items-center gap-3 flex-1 px-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#8b8b8b]" strokeWidth={2}>
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] font-semibold text-[#8b8b8b] uppercase tracking-wider">Search</span>
                  <input type="text" placeholder="Job title or keyword" className="w-full bg-transparent text-[#e1e1e1] text-sm outline-none placeholder-[#8b8b8b]" />
                </div>
              </div>
              <div className="w-[1px] h-10 bg-[#4e4e4e]"></div>
              <div className="flex items-center gap-3 flex-1 px-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#8b8b8b]" strokeWidth={2}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div className="flex flex-col flex-1">
                  <span className="text-[10px] font-semibold text-[#8b8b8b] uppercase tracking-wider">Location</span>
                  <select className="w-full bg-transparent text-[#e1e1e1] text-sm outline-none appearance-none cursor-pointer">
                    <option className="bg-[#2e2e2e]">Select Location</option>
                    <option className="bg-[#2e2e2e]">Pune, MH</option>
                    <option className="bg-[#2e2e2e]">Mumbai, MH</option>
                    <option className="bg-[#2e2e2e]">Bangalore, KA</option>
                    <option className="bg-[#2e2e2e]">Hyderabad, TS</option>
                    <option className="bg-[#2e2e2e]">Delhi, DL</option>
                    <option className="bg-[#2e2e2e]">Remote</option>
                  </select>
                </div>
              </div>
              <button className="flex items-center justify-center w-12 h-12 bg-[#e1e1e1] text-[#0f0f0f] rounded-full hover:bg-[#c3c3c3] transition-colors shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth={2.5}>
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" strokeLinecap="round" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Cards */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
          className="relative z-10 flex flex-wrap lg:flex-nowrap gap-4 w-full mx-auto mt-auto pt-16"
        >
          {cards.map((card, idx) => (
            <div
              key={card.title}
              className={`flex-1 min-w-[12.5rem] px-8 py-6 rounded-full backdrop-blur-md transition-colors ${idx === 0 ? 'bg-[#e1e1e1] text-[#0f0f0f]' : 'bg-[#2e2e2e]/60 text-[#b2b2b2] hover:bg-[#4e4e4e]/80'}`}
            >
              <p className="text-xs font-bold tracking-widest uppercase">{card.title}</p>
            </div>
          ))}
        </motion.div>

      </section>

      {/* Services Section */}
      <section className="relative px-10 py-24 bg-[#e1e1e1] border-t border-[#c3c3c3]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="px-5 py-1.5 rounded-full border border-[#b2b2b2] text-[10px] font-bold tracking-[0.2em] uppercase text-[#4e4e4e] mb-8"
            >
              SECTORS
            </motion.span>
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[#0f0f0f] max-w-3xl leading-[1.1] tracking-tight"
            >
              We connect the bold to achieve the extraordinary
            </motion.h2>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: idx * 0.15 }}
                className="group relative flex flex-col rounded-[2rem] bg-[#c3c3c3]/30 overflow-hidden cursor-pointer border border-[#c3c3c3]"
              >
                {/* Image Container */}
                <div className="relative h-[20rem] w-full p-3 pb-0">
                  <div className="relative w-full h-full rounded-t-[1.25rem] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-transparent" />
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-8 pt-6 flex items-center justify-between transition-colors duration-300 group-hover:bg-[#0f0f0f]">
                  <h3 className="text-xl font-bold text-[#0f0f0f] tracking-tight transition-colors duration-300 group-hover:text-[#e1e1e1]">
                    {service.title}
                  </h3>
                  <div className="w-12 h-12 rounded-full bg-transparent flex items-center justify-center border border-[#b2b2b2] transition-all duration-300 group-hover:bg-[#e1e1e1] group-hover:border-[#e1e1e1]">
                    <div className="w-3 h-3 border-[2.5px] border-[#0f0f0f] transition-colors duration-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative bg-[#e1e1e1] py-24 px-10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 items-stretch relative z-10">

          {/* Left Form Card */}
          <div className="flex-1 bg-[#c3c3c3] rounded-[2rem] p-10 lg:p-16 border border-[#b2b2b2] relative z-20 shadow-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full border border-[#b2b2b2] text-[10px] font-bold tracking-[0.2em] uppercase text-[#4e4e4e] mb-8">
              SCHEDULE CONSULTATION
            </span>
            <h2 className="text-4xl md:text-5xl font-semibold text-[#0f0f0f] mb-4">
              Let's Connect
            </h2>
            <p className="text-[#4e4e4e] mb-10 max-w-md">
              Connect with our experts for a free consultation and tailored solutions.
            </p>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#0f0f0f]">Your name</label>
                  <input type="text" placeholder="e.g. Parth Patel" className="p-3 bg-[#e1e1e1] border border-[#b2b2b2] rounded-lg text-[#0f0f0f] placeholder-[#717171] focus:outline-none focus:border-[#0f0f0f] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#0f0f0f]">Email address</label>
                  <input type="email" placeholder="e.g. parthpatel@email.com" className="p-3 bg-[#e1e1e1] border border-[#b2b2b2] rounded-lg text-[#0f0f0f] placeholder-[#717171] focus:outline-none focus:border-[#0f0f0f] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#0f0f0f]">Phone number</label>
                  <input type="tel" placeholder="e.g. +91 9922113344 " className="p-3 bg-[#e1e1e1] border border-[#b2b2b2] rounded-lg text-[#0f0f0f] placeholder-[#717171] focus:outline-none focus:border-[#0f0f0f] transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-[#0f0f0f]">Company name</label>
                  <input type="text" placeholder="e.g. LTImindtree" className="p-3 bg-[#e1e1e1] border border-[#b2b2b2] rounded-lg text-[#0f0f0f] placeholder-[#717171] focus:outline-none focus:border-[#0f0f0f] transition-colors" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#0f0f0f]">Your message</label>
                <textarea placeholder="Type here ..." rows={4} className="p-3 bg-[#e1e1e1] border border-[#b2b2b2] rounded-lg text-[#0f0f0f] placeholder-[#717171] focus:outline-none focus:border-[#0f0f0f] transition-colors resize-none"></textarea>
              </div>
              <button type="button" className="px-8 py-3.5 mt-4 text-sm font-bold text-[#e1e1e1] bg-[#0f0f0f] rounded-full transition-colors hover:bg-[#2e2e2e]">
                Schedule a Free Consultation
              </button>
            </form>
          </div>

          {/* Right Image area */}
          <div className="flex-1 relative rounded-[2rem] overflow-hidden min-h-[25rem]">
            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80" alt="Consultation" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/20" />

            {/* Call Us Floating Pill */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-11/12 max-w-md bg-[#c3c3c3]/90 backdrop-blur-md rounded-full p-4 flex items-center gap-4 border border-[#b2b2b2]">
              <p className="text-sm text-[#0f0f0f] font-medium leading-relaxed">
                Call us at <a href="tel:1015000200" className="underline underline-offset-2 font-bold">+91 88000 00000</a> or fill out our form, and we'll contact you within one business day.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-[#c3c3c3] py-20 px-10 border-t border-[#b2b2b2]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <h3 className="text-2xl md:text-3xl font-medium text-[#0f0f0f] max-w-xl leading-relaxed">
            Subscribe to JOBSLY Insights, our monthly look at the critical issues facing global businesses.
          </h3>
          <div className="flex items-center w-full max-w-md gap-2">
            <input type="email" placeholder="Your email address" className="flex-1 p-4 rounded-full bg-[#e1e1e1] text-[#0f0f0f] placeholder-[#717171] border border-[#b2b2b2] focus:outline-none focus:border-[#0f0f0f]" />
            <button className="w-14 h-14 shrink-0 bg-[#0f0f0f] rounded-full flex items-center justify-center hover:bg-[#2e2e2e] transition-colors">
              <div className="w-4 h-4 border-[2px] border-[#e1e1e1]" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#e1e1e1] pt-24 pb-12 px-10 border-t border-[#c3c3c3]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">

          {/* Brand Col */}
          <div className="lg:col-span-2 flex flex-col items-start gap-8">
            <a href="#" className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-8 h-8">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7 text-[#4e4e4e]" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M16.5 16.5L21 21" strokeLinecap="round" />
                  <text x="11" y="16" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor" stroke="none">J</text>
                </svg>
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-lg font-bold tracking-[0.15em] text-[#0f0f0f] leading-none uppercase">JOBSLY</span>
              </div>
            </a>

            <div className="text-sm text-[#4e4e4e] space-y-1">
              <p>Boulevard Towers by Brahma Corp</p>
              <p>Off no. 343 3rd Floor</p>
              <p>Sadhu Vaswani Chowk, opp. Vijay Sales</p>
              <p>Pune, 411001</p>
            </div>

            <div className="text-sm text-[#4e4e4e] space-y-1">
              <p>office@jobsly.com</p>
              <p>+91 8800000000</p>
            </div>

            <button className="px-6 py-2.5 text-sm font-semibold text-[#e1e1e1] bg-[#0f0f0f] rounded-full transition-colors hover:bg-[#2e2e2e] mt-2">
              Contact Us
            </button>
          </div>

          {/* Industries Col */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#717171]">INDUSTRIES</h4>
            <ul className="space-y-4 text-sm text-[#0f0f0f]">
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Information Technology</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Manufacturing</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">BPO</a></li>
            </ul>
          </div>

          {/* Services Col */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#717171]">SERVICES</h4>
            <ul className="space-y-4 text-sm text-[#0f0f0f]">
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Consulting</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Careers guidance</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Recruitment and staffing</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Corporate training</a></li>
            </ul>
          </div>

          {/* Quick Links Col */}
          <div className="flex flex-col gap-6">
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#717171]">QUICK LINKS</h4>
            <ul className="space-y-4 text-sm text-[#0f0f0f]">
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Our philosophy</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Insights</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Success story</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#4e4e4e] transition-colors">Our team</a></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-[#c3c3c3] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#717171]">
          <p>© 2026 JOBSLY. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#0f0f0f] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#0f0f0f] transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
