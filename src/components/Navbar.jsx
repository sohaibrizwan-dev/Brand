import { useState } from 'react';
import { X, Menu, ArrowRight, Check, Star, MessageSquare, Zap, Shield, Rocket, Users, TrendingUp, Award } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
  ];

  const services = [
    { icon: Zap, title: 'Fast Performance', desc: 'Lightning-fast load times and optimized performance for the best user experience.' },
    { icon: Shield, title: 'Secure & Reliable', desc: 'Enterprise-grade security and 99.9% uptime guarantee for peace of mind.' },
    { icon: Rocket, title: 'Scalable Solutions', desc: 'Built to grow with your business, from startup to enterprise scale.' },
    { icon: Users, title: 'Expert Support', desc: '24/7 dedicated support team ready to help you succeed.' },
  ];

  const portfolioItems = [
    { title: 'E-Commerce Platform', category: 'Web Development', color: 'from-cyan-400 to-blue-500' },
    { title: 'Mobile Banking App', category: 'Mobile Design', color: 'from-purple-400 to-pink-500' },
    { title: 'AI Dashboard', category: 'Data Analytics', color: 'from-green-400 to-emerald-500' },
    { title: 'Social Network', category: 'Full Stack', color: 'from-orange-400 to-red-500' },
    { title: 'Healthcare Portal', category: 'Enterprise', color: 'from-blue-400 to-indigo-500' },
    { title: 'Gaming Platform', category: 'Interactive', color: 'from-yellow-400 to-orange-500' },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'CEO, TechStart', text: 'Absolutely transformed our business. The results exceeded all expectations!' },
    { name: 'Michael Chen', role: 'CTO, InnovateCo', text: 'Professional, efficient, and delivered on time. Highly recommended!' },
    { name: 'Emily Rodriguez', role: 'Founder, GrowthLab', text: 'Best investment we made this year. The ROI has been incredible!' },
  ];

  const pricingPlans = [
    { 
      name: 'Starter', 
      price: '$29', 
      features: ['5 Projects', 'Basic Support', '10GB Storage', 'Community Access'],
      popular: false 
    },
    { 
      name: 'Professional', 
      price: '$79', 
      features: ['Unlimited Projects', 'Priority Support', '100GB Storage', 'Advanced Analytics', 'API Access'],
      popular: true 
    },
    { 
      name: 'Enterprise', 
      price: '$199', 
      features: ['Unlimited Everything', '24/7 Support', 'Custom Storage', 'White Label', 'Dedicated Manager', 'SLA Guarantee'],
      popular: false 
    },
  ];

  const blogPosts = [
    { title: '10 Tips for Better Web Design', date: 'Oct 20, 2025', category: 'Design' },
    { title: 'The Future of AI in Development', date: 'Oct 18, 2025', category: 'Technology' },
    { title: 'Scaling Your Startup Successfully', date: 'Oct 15, 2025', category: 'Business' },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex-shrink-0 flex items-center">
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Brand
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {menuItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="px-3 lg:px-4 py-2 text-sm lg:text-base font-medium text-slate-200 hover:text-cyan-400 transition-all duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <button className="hidden sm:inline-block px-4 lg:px-6 py-2 lg:py-2.5 text-sm lg:text-base font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-400/50">
                Get Started
              </button>

              <button
                onClick={toggleMenu}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 transition-all duration-300 group"
                aria-label="Toggle menu"
              >
                <div className="relative w-6 h-6">
                  <Menu
                    size={24}
                    className={`absolute transition-all duration-300 ${
                      isOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'
                    } text-cyan-400`}
                  />
                  <X
                    size={24}
                    className={`absolute transition-all duration-300 ${
                      isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'
                    } text-cyan-400`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        ></div>

        <div
          className={`absolute top-16 right-0 w-full sm:w-80 h-[calc(100vh-64px)] bg-gradient-to-b from-slate-800 to-slate-900 border-l border-slate-700/50 shadow-2xl transition-all duration-500 transform ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col pt-6 px-4 space-y-2">
            {menuItems.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`px-6 py-3 text-lg font-medium text-slate-200 hover:text-cyan-400 hover:bg-slate-700/50 rounded-lg transition-all duration-300 transform hover:translate-x-2 ${
                  isOpen
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
                style={{
                  transitionDelay: isOpen ? `${idx * 50}ms` : '0ms',
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div id="home" className="min-h-screen pt-32 sm:pt-40 lg:pt-48 px-4 sm:px-6 lg:px-8 flex items-center pb-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="relative w-full max-w-md lg:max-w-lg">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-2xl blur-3xl opacity-40 animate-pulse"></div>
                <div className="relative w-full h-96 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl shadow-2xl border border-cyan-400/20 flex items-center justify-center overflow-hidden">
                  <div className="text-6xl">🚀</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center order-1 lg:order-2 text-center lg:text-left">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Discover </span>
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  Amazing
                </span>
                <span className="text-white"> Possibilities</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
                Experience the perfect blend of design and functionality. Our cutting-edge solutions deliver results that exceed expectations. Transform your vision into reality with our innovative approach.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="px-8 py-4 text-base font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-400/50 flex items-center justify-center gap-2 group">
                  Get Started
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 text-base font-semibold text-cyan-400 border-2 border-cyan-400 hover:bg-cyan-400/10 rounded-lg transition-all duration-300 transform hover:scale-105">
                  Learn More
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-700/50">
                <div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">500+</p>
                  <p className="text-slate-400 text-sm mt-1">Happy Clients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">1000+</p>
                  <p className="text-slate-400 text-sm mt-1">Projects Done</p>
                </div>
                <div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">50+</p>
                  <p className="text-slate-400 text-sm mt-1">Team Members</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Why Choose <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Us?</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              We combine innovation, expertise, and passion to deliver exceptional results that drive your success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-cyan-400/10">
                <service.icon className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-slate-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Comprehensive solutions tailored to meet your unique business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {['Web Development', 'Mobile Apps', 'UI/UX Design', 'Cloud Solutions', 'Digital Marketing', 'Consulting'].map((service, idx) => (
              <div key={idx} className="group relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="w-8 h-8 text-slate-900" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{service}</h3>
                  <p className="text-slate-400 mb-4">Professional {service.toLowerCase()} services that deliver exceptional results and drive growth.</p>
                  <button className="text-cyan-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Section */}
      <div id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Portfolio</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Showcasing our best work and successful projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-xl cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}></div>
                <div className="relative h-64 p-6 flex flex-col justify-end transform group-hover:scale-105 transition-transform duration-300">
                  <span className="text-white/80 text-sm font-medium mb-2">{item.category}</span>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              What Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-slate-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Simple <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Pricing</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Choose the perfect plan for your needs. No hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => (
              <div key={idx} className={`relative bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border transition-all duration-300 transform hover:scale-105 ${plan.popular ? 'border-cyan-400 shadow-xl shadow-cyan-400/20' : 'border-slate-700/50 hover:border-cyan-400/50'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{plan.price}</span>
                  <span className="text-slate-400">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-slate-300">
                      <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${plan.popular ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 hover:from-cyan-300 hover:to-blue-400' : 'border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Section */}
      <div id="blog" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Latest <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Insights</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Stay updated with the latest trends and insights from our blog.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, idx) => (
              <div key={idx} className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden group cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  <MessageSquare className="w-16 h-16 text-slate-600 group-hover:text-cyan-400 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-cyan-400 text-sm font-semibold">{post.category}</span>
                    <span className="text-slate-500 text-sm">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{post.title}</h3>
                  <button className="text-cyan-400 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span>
            </h2>
            <p className="text-slate-300 text-lg">
              Ready to start your project? Let's talk!
            </p>
          </div>

          <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-slate-700/50">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors" />
              </div>
              <input type="text" placeholder="Subject" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors" />
              <textarea placeholder="Your Message" rows="5" className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none transition-colors resize-none"></textarea>
              <button type="submit" className="w-full py-4 text-base font-semibold text-slate-900 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-400/50">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4">
                Brand
              </div>
              <p className="text-slate-400">Creating amazing digital experiences for businesses worldwide.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                {['About Us', 'Careers', 'Team', 'Contact'].map((item, idx) => (
                  <li key={idx}><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                {['Blog', 'Documentation', 'Support', 'FAQ'].map((item, idx) => (
                  <li key={idx}><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item, idx) => (
                  <li key={idx}><a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-700/50 text-center text-slate-400">
            <p>© 2025 Brand. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}