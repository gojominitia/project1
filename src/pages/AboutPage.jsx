// src/pages/AboutPage.jsx
import React, { useState, useMemo } from 'react';
import LandingHeader from '../components/layout/headers/LandingHeader';
import CustomerServiceModal from '../components/about/CustomerServiceModal';
import { useModal } from '../contexts/ModalContext';
import {
  features,
  serviceOptions,
  companyTimeline,
  companyValues,
  platformStats,
  contactInfo,
  footerIcons
} from '../data/aboutPageData';
import { Button } from '../components/ui';

const AboutPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeService, setActiveService] = useState('');

  const openServiceModal = (service) => {
    setActiveService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);
  
   const { openModal } = useModal();
  
  
  const handleLoginClick = () => {
    openModal('auth'); // This opens the auth modal
  };  

  // Memoized background animation components
  const BackgroundAnimations = useMemo(() => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-bounce" />
      <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-green-500/15 rounded-full blur-2xl animate-spin" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-ping" />
    </div>
  ), []);

  // Hero Section Component
  const HeroSection = () => (
    <div className="text-center mb-20">
      <div className="inline-block mb-8 animate-fade-in-up">
        <div className="text-8xl font-black bg-gradient-to-r from-accent to-purple-600 bg-clip-text text-transparent mb-4">
          YOTop10
        </div>
        <div className="w-32 h-2 bg-gradient-to-r from-accent to-purple-600 rounded-full mx-auto" />
      </div>
      
      <h1 className="text-6xl font-black text-text mb-8 leading-tight animate-fade-in-up">
        Where Communities Rank{' '}
        <span className="bg-gradient-to-r from-accent to-purple-600 bg-clip-text text-transparent">
          Everything That Matters
        </span>
      </h1>
      
      <p className="text-2xl text-muted max-w-4xl mx-auto leading-relaxed mb-12 animate-fade-in-up">
        Welcome to YOTop10 - the world's premier platform for community-powered rankings. 
        We believe that collective wisdom creates better, more authentic, and more meaningful 
        rankings than any single expert or algorithm.
      </p>
    </div>
  );

  // Statistics Grid Component
  const StatisticsGrid = () => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
      {platformStats.map((stat, index) => (
        <div 
          key={stat.label}
          className="bg-surface/80 backdrop-blur-lg rounded-2xl border-2 border-border p-6 text-center hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mx-auto mb-3">
            <i className={`${stat.icon} text-accent text-lg`} />
          </div>
          <div className="text-2xl font-black text-text mb-2">{stat.number}</div>
          <div className="text-sm text-muted font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );

  // Story Section Component
  const StorySection = () => (
    <div className="bg-surface/80 backdrop-blur-lg rounded-3xl border-2 border-border p-12 mb-16 shadow-2xl hover:shadow-3xl transition-all duration-500">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-black text-text mb-8 bg-gradient-to-r from-text to-muted bg-clip-text text-transparent">
            Our Story & Mission
          </h2>
          <div className="space-y-6 text-lg text-text leading-relaxed">
            <p>
              <strong className="text-accent">YOTop10 was born from a simple yet powerful observation:</strong> 
              when people come together to rank their favorites across any category, the collective 
              results are consistently more insightful, diverse, and accurate than any individual 
              ranking or expert opinion.
            </p>
            <p>
              We started with a vision to create a digital space where communities could 
              collectively determine what's truly exceptional in every imaginable category - 
              from entertainment and technology to sports, lifestyle, education, and beyond.
            </p>
          </div>
          
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-accent/10 rounded-xl">
              <div className="text-2xl font-black text-accent mb-2">24/7</div>
              <div className="text-sm text-muted font-medium">Active Community</div>
            </div>
            <div className="text-center p-4 bg-purple-500/10 rounded-xl">
              <div className="text-2xl font-black text-purple-500 mb-2">100%</div>
              <div className="text-sm text-muted font-medium">User-Driven</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-96 h-96 bg-gradient-to-br from-accent via-purple-600 to-blue-600 rounded-3xl flex items-center justify-center animate-float">
              <i className="fas fa-users text-white text-8xl" />
            </div>
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-green-500/20 rounded-2xl flex items-center justify-center animate-bounce">
              <i className="fas fa-trophy text-green-500 text-2xl" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center animate-ping">
              <i className="fas fa-star text-orange-500 text-xl" />
            </div>
            <div className="absolute top-8 -right-8 w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center animate-pulse">
              <i className="fas fa-chart-line text-blue-500 text-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Timeline Component
  const TimelineSection = () => (
    <div className="mb-20">
      <h2 className="text-5xl font-black text-text text-center mb-16 bg-gradient-to-r from-text to-muted bg-clip-text text-transparent">
        Our Journey
      </h2>
      <div className="relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-accent to-purple-600" />
        
        {companyTimeline.map((milestone, index) => (
          <div 
            key={milestone.year}
            className={`flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
          >
            <div className="w-1/2 pr-8 pl-8">
              <div className="bg-surface/80 backdrop-blur-lg rounded-3xl border-2 border-border p-8 hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                    <i className={`${milestone.icon} text-accent text-2xl`} />
                  </div>
                  <div>
                    <div className="text-3xl font-black text-accent">{milestone.year}</div>
                    <div className="text-xl font-black text-text">{milestone.title}</div>
                  </div>
                </div>
                <p className="text-muted leading-relaxed mb-4">{milestone.description}</p>
                <div className="flex flex-wrap gap-2">
                  {milestone.achievements.map((achievement) => (
                    <span key={achievement} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="w-8 h-8 bg-accent rounded-full border-4 border-bg z-10" />
            <div className="w-1/2 pl-8 pr-8" />
          </div>
        ))}
      </div>
    </div>
  );

  // Values Section Component
  const ValuesSection = () => (
    <div className="mb-20">
      <h2 className="text-5xl font-black text-text text-center mb-16 bg-gradient-to-r from-text to-muted bg-clip-text text-transparent">
        Our Values & Principles
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {companyValues.map((value) => (
          <div 
            key={value.title}
            className="bg-surface/80 backdrop-blur-lg rounded-3xl border-2 border-border p-8 hover:transform hover:-translate-y-3 transition-all duration-500 hover:shadow-2xl"
          >
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 bg-accent/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <i className={`${value.icon} text-accent text-3xl`} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-text mb-4">{value.title}</h3>
                <p className="text-muted leading-relaxed mb-6">{value.description}</p>
                <div className="space-y-2">
                  {value.principles.map((principle) => (
                    <div key={principle} className="flex items-center gap-3">
                      <i className="fas fa-check text-green-500 text-sm" />
                      <span className="text-text font-medium">{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Features Grid Component
  const FeaturesSection = () => (
    <div className="mb-20">
      <h2 className="text-5xl font-black text-text text-center mb-16 bg-gradient-to-r from-text to-muted bg-clip-text text-transparent">
        Platform Features & Capabilities
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {features.map((feature) => (
          <div 
            key={feature.title}
            className="bg-surface/80 backdrop-blur-lg rounded-2xl border-2 border-border p-6 hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
          >
            <div className={`w-14 h-14 bg-${feature.color}-500/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
              <i className={`${feature.icon} text-${feature.color}-500 text-xl`} />
            </div>
            <h3 className="text-lg font-black text-text mb-3 text-center group-hover:text-accent transition-colors">
              {feature.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4 text-center">
              {feature.description}
            </p>
            <div className="text-center">
              <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-bold">
                {feature.stats}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Service Options Component
  const ServiceOptionsSection = () => (
    <div className="mb-20">
      <h2 className="text-5xl font-black text-text text-center mb-4">We're Here to Help</h2>
      <p className="text-muted text-center text-xl mb-12 max-w-3xl mx-auto">
        Our dedicated support team is available around the clock to assist you 
        with any questions, issues, or suggestions.
      </p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceOptions.map((service) => (
          <div 
            key={service.type}
            className="bg-surface/80 backdrop-blur-lg rounded-2xl border-2 border-border p-6 hover:transform hover:-translate-y-2 hover:shadow-xl transition-all duration-300 cursor-pointer group"
            onClick={() => openServiceModal(service.type)}
          >
            <div className={`w-16 h-16 bg-${service.color}-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <i className={`${service.icon} text-${service.color}-500 text-2xl`} />
            </div>
            <h3 className="text-xl font-black text-text mb-3 text-center group-hover:text-accent transition-colors">
              {service.title}
            </h3>
            <p className="text-muted text-center leading-relaxed mb-4">
              {service.description}
            </p>
            <div className="text-center mb-3">
              <span className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold">
                Response: {service.responseTime}
              </span>
            </div>
            <div className="text-center">
              <button className="bg-accent text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-accent/80 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Contact Section Component
  const ContactSection = () => (
    <div className="grid lg:grid-cols-2 gap-8 mb-20">
      <div className="bg-surface/80 backdrop-blur-lg rounded-3xl border-2 border-border p-10">
        <h2 className="text-3xl font-black text-text mb-8">Contact Information</h2>
        <div className="space-y-6">
          {contactInfo.map((contact) => (
            <div key={contact.title} className="flex items-center gap-6 p-4 rounded-xl hover:bg-accent/5 transition-colors group">
              <div className={`w-14 h-14 bg-${contact.color}-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <i className={`${contact.icon} text-${contact.color}-500 text-xl`} />
              </div>
              <div className="flex-1">
                <h4 className="font-black text-text text-lg mb-1">{contact.title}</h4>
                <a 
                  href={`mailto:${contact.email}`} 
                  className="text-accent hover:underline font-medium text-lg"
                >
                  {contact.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fixed Support Excellence Section - Visible on Light Theme */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border-2 border-gray-200 dark:border-gray-700 p-10 shadow-xl">
        <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-8">Support Excellence</h2>
        <div className="space-y-6">
          <div className="text-center p-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl text-white shadow-lg">
            <i className="fas fa-clock text-4xl mb-4"></i>
            <h3 className="text-2xl font-black mb-2">Rapid Response Times</h3>
            <p className="opacity-90">Average response time under 2 hours for urgent matters</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-green-500/10 dark:bg-green-500/20 rounded-xl border border-green-500/20">
              <i className="fas fa-check-circle text-green-600 dark:text-green-400 text-2xl mb-2"></i>
              <div className="font-black text-gray-900 dark:text-white">98%</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Satisfaction Rate</div>
            </div>
            <div className="text-center p-4 bg-blue-500/10 dark:bg-blue-500/20 rounded-xl border border-blue-500/20">
              <i className="fas fa-users text-blue-600 dark:text-blue-400 text-2xl mb-2"></i>
              <div className="font-black text-gray-900 dark:text-white">24/7</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Support Available</div>
            </div>
          </div>

          <div className="p-4 bg-yellow-500/10 dark:bg-yellow-500/20 rounded-xl border border-yellow-500/20">
            <div className="flex items-center gap-3 mb-2">
              <i className="fas fa-exclamation-triangle text-yellow-600 dark:text-yellow-400"></i>
              <span className="font-black text-gray-900 dark:text-white">Urgent Matters</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              For critical issues affecting platform functionality, include <strong className="text-gray-900 dark:text-white">"URGENT"</strong> 
              in your email subject line for prioritized support response.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // CTA Section Component
  const CTASection = () => (
    <div className="text-center mb-20">
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-white/30 animate-pulse" />
        <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full animate-bounce" />
        <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/20 rounded-full animate-ping" />
        
        <h2 className="text-4xl font-black mb-6 relative z-10">Ready to Join Our Global Community?</h2>
        <p className="text-xl mb-8 opacity-90 relative z-10">
          Start creating, voting, and discovering the best of everything with millions of 
          passionate users worldwide.
        </p>
        <button 
          onClick={handleLoginClick} 
          className="bg-white text-accent px-10 py-4 rounded-full font-black text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl relative z-10"
        >
          Start Your Ranking Journey 🚀
        </button>
      </div>
    </div>
  );

  // Footer Component
  const FooterSection = () => (
    <div className="text-center border-t border-border pt-12">
      <div className="mb-6">
        <div className="text-sm text-muted mb-2">A PRODUCT OF</div>
        <a 
          href="https://o4ainnovations.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="block cursor-pointer"
        >
          <div className="text-3xl font-black bg-gradient-to-r from-accent to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300">
            O4A INNOVATIONS
          </div>
        </a>
      </div>
      
      <div className="flex justify-center items-center gap-8 mb-6">
        {footerIcons.map((icon) => (
          <div key={icon} className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center hover:scale-110 transition-transform">
            <i className={`${icon} text-accent text-lg`} />
          </div>
        ))}
      </div>
      
      <div className="text-muted text-sm">
        &copy; 2025 YOTop10. All rights reserved. | Powered by{' '}
        <a 
          href="https://o4ainnovations.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          O4A INNOVATIONS
        </a>
      </div>
      
      <div className="mt-4 text-xs text-muted/60">
        Building the future of community-driven discovery and authentic rankings
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg text-text transition-colors duration-300">
      <LandingHeader />
      
      {BackgroundAnimations}

      <div className="relative z-10 pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <HeroSection />
          <StatisticsGrid />
          <StorySection />
          <TimelineSection />
          <ValuesSection />
          <FeaturesSection />
          <ServiceOptionsSection />
          <ContactSection />
          <CTASection />
          <FooterSection />
        </div>
      </div>

      <CustomerServiceModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        serviceType={activeService}
      />
    </div>      
  );
};

export default AboutPage;