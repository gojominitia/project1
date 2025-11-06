'use client';

import React from 'react';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Terms of Service
            </h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="mb-8">
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Effective Date:</strong> November 6, 2025
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Acceptance of Terms</h2>
            <p className="text-gray-600 dark:text-gray-300">
              By accessing and using YOTop10, you accept and agree to be bound by the terms 
              and provision of this agreement.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">User Conduct</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Users are expected to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
              <li>Respect other users and maintain civil discourse</li>
              <li>Post original content or properly attribute sources</li>
              <li>Follow community guidelines and content policies</li>
              <li>Not engage in harassment, spam, or harmful activities</li>
            </ul>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Content Policy</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Users retain ownership of their content but grant YOTop10 a license to display, 
              distribute, and promote it on the platform. We reserve the right to remove 
              content that violates our policies.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Limitation of Liability</h2>
            <p className="text-gray-600 dark:text-gray-300">
              YOTop10 shall not be liable for any indirect, incidental, special, or 
              consequential damages arising from your use of the service.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p className="text-gray-600 dark:text-gray-300">
              For questions about these Terms of Service, please contact us at 
              legal@yotop10.com.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}