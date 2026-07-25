import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const TermsOfServicePage = () => {
  const lastUpdated = "May 25, 2026";

  return (
    <>
      <Helmet>
        <title>PillPointer - Terms of Service</title>
        <meta name="description" content="Terms of Service for PillPointer. Read the rules and guidelines for using our platform." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 border-b border-border pb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-secondary tracking-tight mb-4">
                Terms of Service
              </h1>
              <p className="text-muted-foreground">Last Updated: {lastUpdated}</p>
            </div>

            <div className="legal-content space-y-10 text-foreground/90">
              <section>
                <h2>1. About PillPointer</h2>
                <p>PillPointer is a technology platform that connects users with independent pharmacies. We provide a digital interface for users to locate medications, submit prescriptions, and arrange for fulfillment by licensed pharmacy partners.</p>
              </section>

              <section>
                <h2>2. Eligibility</h2>
                <p>You must be at least 18 years old to use our Services. By agreeing to these Terms, you represent and warrant to us that you are at least 18 years old and have the legal capacity to enter into a binding contract.</p>
              </section>

              <section>
                <h2>3. User Accounts</h2>
                <p>To access certain features of the platform, you must register for an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.</p>
              </section>

              <section>
                <h2>4. Services Provided</h2>
                <p>PillPointer acts solely as an intermediary technology platform. We do not sell medications directly, nor do we employ pharmacists. The actual sale and dispensing of medications are conducted entirely by the independent partner pharmacies listed on our platform.</p>
              </section>

              <section>
                <h2>5. No Medical Advice</h2>
                <p>The content provided on PillPointer is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>
              </section>

              <section>
                <h2>6. Pharmacy Responsibilities</h2>
                <p>Partner pharmacies are solely responsible for verifying prescriptions, dispensing medications accurately, providing necessary patient counseling, and complying with all applicable local, state, and federal laws regarding pharmacy operations and medication dispensing.</p>
              </section>

              <section>
                <h2>7. User Responsibilities</h2>
                <p>You agree to provide accurate, current, and complete information when using our services. You are responsible for ensuring that any prescriptions uploaded are valid, legally obtained, and intended for your personal use or the use of someone for whom you are legally authorized to act.</p>
              </section>

              <section>
                <h2>8. Payments and Transactions</h2>
                <p>Prices for medications are set by the respective partner pharmacies. PillPointer may facilitate payment processing on behalf of the pharmacies. You agree to pay all charges incurred by you or on your behalf through the platform, at the prices in effect when such charges are incurred.</p>
              </section>

              <section>
                <h2>9. Delivery Services</h2>
                <p>If delivery services are utilized, they may be provided by the pharmacy directly or through third-party logistics partners. Delivery times are estimates and are not guaranteed. You are responsible for ensuring someone is available to receive the delivery, especially for prescription medications.</p>
              </section>

              <section>
                <h2>10. Intellectual Property</h2>
                <p>The platform and its original content, features, and functionality are owned by PillPointer and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.</p>
              </section>

              <section>
                <h2>11. Privacy</h2>
                <p>Your use of the platform is also governed by our Privacy Policy. Please review our <a href="/privacy-policy" className="text-primary hover:underline font-medium">Privacy Policy</a> to understand our practices regarding the collection and use of your personal information.</p>
              </section>

              <section>
                <h2>12. Limitation of Liability</h2>
                <p>In no event shall PillPointer, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the platform.</p>
              </section>

              <section>
                <h2>13. Platform Availability</h2>
                <p>We strive to ensure the platform is available continuously, but we do not guarantee uninterrupted access. We reserve the right to modify, suspend, or discontinue the platform or any service to which it connects, with or without notice and without liability to you.</p>
              </section>

              <section>
                <h2>14. Termination</h2>
                <p>We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the platform will immediately cease.</p>
              </section>

              <section>
                <h2>15. Third-Party Services</h2>
                <p>Our platform may contain links to third-party web sites or services that are not owned or controlled by PillPointer. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>
              </section>

              <section>
                <h2>16. Governing Law</h2>
                <p>These Terms shall be governed and construed in accordance with the laws of India. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts located in Chennai, Tamil Nadu.</p>
              </section>

              <section>
                <h2>17. Changes to These Terms</h2>
                <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our platform after those revisions become effective, you agree to be bound by the revised terms.</p>
              </section>

              <section>
                <h2>18. Contact Information</h2>
                <p>If you have any questions about these Terms, please contact us at <a href="mailto:support@pillpointer.in" className="text-primary hover:underline font-medium">support@pillpointer.in</a>.</p>
              </section>

              <section>
                <h2>19. Disclaimer</h2>
                <p>Your use of the platform is at your sole risk. The platform is provided on an "AS IS" and "AS AVAILABLE" basis. The platform is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement or course of performance.</p>
              </section>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default TermsOfServicePage;