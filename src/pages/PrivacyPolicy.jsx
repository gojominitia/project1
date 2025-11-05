// src/pages/PrivacyPolicy.jsx
import React from 'react';
import LandingHeader from '../components/layout/headers/LandingHeader';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background text-text">
      <LandingHeader />
      
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-text mb-4">Privacy Policy</h1>
            <p className="text-muted">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="bg-surface rounded-2xl border-2 border-border p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-text mb-4">1. Information We Collect</h2>
              <div className="space-y-3 text-text">
                <p><strong>Account Information:</strong> When you create an account, we collect your username, email address, and profile information.</p>
                <p><strong>Content:</strong> We store the rankings, comments, votes, and other content you create on our platform.</p>
                <p><strong>Usage Data:</strong> We collect information about how you interact with our services, including your IP address, browser type, and pages visited.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">2. How We Use Your Information</h2>
              <div className="space-y-3 text-text">
                <p>• To provide and maintain our services</p>
                <p>• To personalize your experience</p>
                <p>• To communicate with you about updates and features</p>
                <p>• To improve our platform and develop new features</p>
                <p>• To ensure the security of our services</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">3. Data Sharing</h2>
              <p className="text-text">
                We do not sell your personal information to third parties. We may share aggregated, 
                non-personally identifiable information with partners for analytics and improvement purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">4. Your Rights</h2>
              <div className="space-y-3 text-text">
                <p>• Access and download your data</p>
                <p>• Correct inaccurate information</p>
                <p>• Delete your account and associated data</p>
                <p>• Opt-out of marketing communications</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">5. Contact Us</h2>
              <p className="text-text">
                If you have any questions about this Privacy Policy, please contact us at:
                <br />
                <strong>Email:</strong> privacy@yotop10.com
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;