// src/components/about/CustomerServiceModal.jsx
import React, { useState } from 'react';

const CustomerServiceModal = ({ isOpen, onClose, serviceType }) => {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    description: '',
    priority: 'normal'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const serviceConfigs = {
    support: {
      title: 'Customer Support',
      icon: 'fas fa-headset',
      description: 'Get help with any issues or questions about YOTop10',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/20',
      gradient: 'from-blue-500 to-blue-600',
      fields: ['email', 'subject', 'description', 'priority'],
      placeholder: {
        subject: 'What do you need help with?',
        description: 'Please describe your issue in detail...'
      }
    },
    bug: {
      title: 'Report a Problem',
      icon: 'fas fa-bug',
      description: 'Found a technical issue? Help us improve by reporting it',
      color: 'text-red-500',
      bgColor: 'bg-red-500/20',
      gradient: 'from-red-500 to-red-600',
      fields: ['email', 'subject', 'description'],
      placeholder: {
        subject: 'Brief description of the problem',
        description: 'Steps to reproduce the issue, what you expected to happen, and what actually happened...'
      }
    },
    feature: {
      title: 'Feature Request',
      icon: 'fas fa-lightbulb',
      description: 'Share your ideas to make YOTop10 even better',
      color: 'text-green-500',
      bgColor: 'bg-green-500/20',
      gradient: 'from-green-500 to-green-600',
      fields: ['email', 'subject', 'description'],
      placeholder: {
        subject: 'Feature suggestion title',
        description: 'Describe your feature idea and how it would improve the platform...'
      }
    },
    account: {
      title: 'Account Help',
      icon: 'fas fa-user-shield',
      description: 'Get assistance with account issues and security concerns',
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/20',
      gradient: 'from-purple-500 to-purple-600',
      fields: ['email', 'subject', 'description', 'priority'],
      placeholder: {
        subject: 'Account issue description',
        description: 'Please describe your account problem and any relevant details...'
      }
    },
    moderation: {
      title: 'Content Report',
      icon: 'fas fa-flag',
      description: 'Report inappropriate content or community guideline violations',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/20',
      gradient: 'from-orange-500 to-orange-600',
      fields: ['email', 'subject', 'description'],
      placeholder: {
        subject: 'Content violation report',
        description: 'Please provide details about the content and why it violates our guidelines...'
      }
    }
  };

  const config = serviceConfigs[serviceType] || serviceConfigs.support;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitted(true);
      setTimeout(() => {
        onClose();
        setSubmitted(false);
        setFormData({ email: '', subject: '', description: '', priority: 'normal' });
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-surface rounded-3xl border-2 border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`bg-gradient-to-r ${config.gradient} p-6 rounded-t-3xl text-white`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center`}>
                <i className={`${config.icon} text-white text-xl`}></i>
              </div>
              <div>
                <h2 className="text-2xl font-black">{config.title}</h2>
                <p className="opacity-90 text-sm">{config.description}</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-check text-green-500 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-black text-text mb-2">Thank You!</h3>
              <p className="text-muted mb-6">
                Your {serviceType} request has been submitted successfully. 
                We'll get back to you within 2 hours.
              </p>
              <div className="animate-pulse text-accent">
                <i className="fas fa-spinner fa-spin text-2xl"></i>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-text mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-text placeholder-muted"
                  placeholder="your@email.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-bold text-text mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-text placeholder-muted"
                  placeholder={config.placeholder.subject}
                />
              </div>

              {/* Priority (if applicable) */}
              {config.fields.includes('priority') && (
                <div>
                  <label className="block text-sm font-bold text-text mb-2">
                    Priority Level
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors text-text"
                  >
                    <option value="low">Low Priority</option>
                    <option value="normal">Normal Priority</option>
                    <option value="high">High Priority</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-text mb-2">
                  Detailed Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl focus:border-accent focus:outline-none transition-colors resize-none text-text placeholder-muted"
                  placeholder={config.placeholder.description}
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border-2 border-border text-text rounded-xl font-bold hover:bg-surface transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`flex-1 px-6 py-3 bg-gradient-to-r ${config.gradient} text-white rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="fas fa-spinner fa-spin"></i>
                      Submitting...
                    </span>
                  ) : (
                    'Submit Request'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerServiceModal;