// src/pages/TermsOfService.jsx
import React from 'react';
import LandingHeader from '../components/layout/headers/LandingHeader';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background text-text">
      <LandingHeader />
      
      <div className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-text mb-4">Terms of Service</h1>
            <p className="text-muted">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="bg-surface rounded-2xl border-2 border-border p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-text mb-4">1. Acceptance of Terms</h2>
              <p className="text-text">
                By accessing or using YOTop10, you agree to be bound by these Terms of Service 
                and our Privacy Policy. If you disagree with any part of the terms, you may not access our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">2. User Accounts</h2>
              <div className="space-y-3 text-text">
                <p>• You must be at least 13 years old to use our services</p>
                <p>• You are responsible for maintaining the security of your account</p>
                <p>• You may not use another user's account without permission</p>
                <p>• We reserve the right to suspend or terminate accounts that violate our terms</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">3. User Content</h2>
              <div className="space-y-3 text-text">
                <p><strong>Ownership:</strong> You retain ownership of the content you create on YOTop10.</p>
                <p><strong>License:</strong> By posting content, you grant us a license to display and distribute that content on our platform.</p>
                <p><strong>Prohibited Content:</strong> You may not post content that is illegal, harmful, threatening, abusive, or infringes on others' rights.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">4. Community Guidelines</h2>
              <div className="space-y-3 text-text">
                <p>• Be respectful to other users</p>
                <p>• Do not spam or post repetitive content</p>
                <p>• Do not engage in harassment or hate speech</p>
                <p>• Do not attempt to manipulate voting systems</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">5. Termination</h2>
              <p className="text-text">
                We may terminate or suspend your account immediately, without prior notice, 
                for conduct that we believe violates these Terms or is harmful to other users.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-text mb-4">6. Changes to Terms</h2>
              <p className="text-text">
                We reserve the right to modify these terms at any time. We will notify users 
                of significant changes. Continued use of our services after changes constitutes acceptance.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;