import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const PrivacyPolicyPage = () => {
  const lastUpdated = "May 25, 2026";

  return (
    <>
      <Helmet>
        <title>PillPointer - Privacy Policy</title>
        <meta name="description" content="Privacy Policy for PillPointer. Learn how we collect, use, and protect your data." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12 border-b border-border pb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-secondary tracking-tight mb-4">
                Privacy Policy
              </h1>
              <p className="text-muted-foreground">Last Updated: {lastUpdated}</p>
            </div>

            <div className="legal-content space-y-10 text-foreground/90">
              <section>
                <h2>1. Introduction</h2>
                <p>Welcome to PillPointer. We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website services.</p>
              </section>

              <section>
                <h2>2. About PillPointer</h2>
                <p>PillPointer is a digital health platform designed to connect users with local pharmacies, facilitating medication discovery, prescription management, and health-related services. Our mission is to improve healthcare access while maintaining the highest standards of data privacy.</p>
              </section>

              <section>
                <h2>3. Information We Collect</h2>
                <p>We collect several different types of information for various purposes to provide and improve our Service to you.</p>
                
                <h3>3.1 Users</h3>
                <p>When you register for an account, we may collect personal information such as your name, email address, phone number, date of birth, and delivery address.</p>
                
                <h3>3.2 Pharmacies</h3>
                <p>For pharmacy partners, we collect business details, licensing information, contact details of representatives, and operational data necessary to facilitate platform services.</p>
                
                <h3>3.3 Automatically Collected Information</h3>
                <p>We automatically collect certain information when you visit, use, or navigate the platform. This information does not reveal your specific identity but may include device and usage information, such as your IP address, browser and device characteristics, operating system, language preferences, referring URLs, device name, country, location, and information about how and when you use our platform.</p>
              </section>

              <section>
                <h2>4. Why We Collect Information</h2>
                <p>We use personal information collected via our platform for a variety of business purposes described below:</p>
                <ul>
                  <li>To facilitate account creation and logon process.</li>
                  <li>To provide and deliver the services you request.</li>
                  <li>To process your transactions and send related information.</li>
                  <li>To send administrative information to you.</li>
                  <li>To fulfill and manage your orders.</li>
                  <li>To respond to user inquiries and offer support.</li>
                  <li>To request feedback and contact you about your use of our platform.</li>
                  <li>To protect our services and prevent fraud.</li>
                  <li>To enforce our terms, conditions, and policies for business purposes, to comply with legal and regulatory requirements.</li>
                </ul>
              </section>

              <section>
                <h2>5. Location Information</h2>
                <p>We may request access or permission to track location-based information from your mobile device, either continuously or while you are using our mobile application, to provide location-based services such as finding nearby pharmacies. You can change our access or permissions in your device's settings.</p>
              </section>

              <section>
                <h2>6. Prescription and Health Information</h2>
                <p>To facilitate medication fulfillment, you may choose to upload prescriptions or share health-related information. This data is treated with strict confidentiality, encrypted in transit and at rest, and shared only with the specific pharmacy you select for fulfillment.</p>
              </section>

              <section>
                <h2>7. Data Sharing and Disclosure</h2>
                
                <h3>7.1 Partner Pharmacies</h3>
                <p>We share necessary information (such as your name, contact details, and prescription data) with partner pharmacies only when you explicitly initiate an order or inquiry with them.</p>
                
                <h3>7.2 Service Providers</h3>
                <p>We may share your data with third-party vendors, service providers, contractors, or agents who perform services for us or on our behalf and require access to such information to do that work (e.g., payment processing, data analysis, email delivery, hosting services).</p>
                
                <h3>7.3 Legal Authorities</h3>
                <p>We may disclose your information where we are legally required to do so in order to comply with applicable law, governmental requests, a judicial proceeding, court order, or legal process.</p>
              </section>

              <section>
                <h2>8. Data Security</h2>
                <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.</p>
              </section>

              <section>
                <h2>9. Data Retention</h2>
                <p>We will only keep your personal information for as long as it is necessary for the purposes set out in this privacy notice, unless a longer retention period is required or permitted by law (such as tax, accounting, or other legal requirements).</p>
              </section>

              <section>
                <h2>10. Your Rights</h2>
                <p>Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, update, or request deletion of your personal data. You can review and change your personal information by logging into your account settings.</p>
              </section>

              <section>
                <h2>11. Children's Privacy</h2>
                <p>We do not knowingly solicit data from or market to children under 18 years of age. By using the platform, you represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such minor dependent's use of the platform.</p>
              </section>

              <section>
                <h2>12. Third-Party Services</h2>
                <p>The platform may contain links to third-party websites and applications of interest, including advertisements and external services, that are not affiliated with us. Once you have used these links to leave our platform, any information you provide to these third parties is not covered by this Privacy Policy.</p>
              </section>

              <section>
                <h2>13. Cross-Border Data Transfers</h2>
                <p>Your information may be transferred to, and maintained on, computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those from your jurisdiction. We ensure appropriate safeguards are in place for such transfers.</p>
              </section>

              <section>
                <h2>14. Changes to This Privacy Policy</h2>
                <p>We may update this privacy notice from time to time. The updated version will be indicated by an updated "Revised" date and the updated version will be effective as soon as it is accessible. We encourage you to review this privacy notice frequently to be informed of how we are protecting your information.</p>
              </section>

              <section>
                <h2>15. Contact Us</h2>
                <p>If you have questions or comments about this notice, you may email us at <a href="mailto:support@pillpointer.in" className="text-primary hover:underline font-medium">support@pillpointer.in</a>.</p>
              </section>

              <section>
                <h2>16. Consent</h2>
                <p>By using our platform, you hereby consent to our Privacy Policy and agree to its terms. If you do not agree with this policy, please do not use our services.</p>
              </section>
            </div>

            {/* Quick Links Section */}
            <div className="mt-16 pt-8 border-t border-border">
              <h3 className="text-xl font-semibold text-secondary mb-6">Quick Links</h3>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/" 
                  className="inline-flex items-center justify-center rounded-full bg-secondary/10 px-6 py-2.5 text-sm font-medium text-secondary transition-all duration-200 hover:bg-secondary/20"
                >
                  Home
                </Link>
                <Link 
                  to="/#features" 
                  className="inline-flex items-center justify-center rounded-full bg-secondary/10 px-6 py-2.5 text-sm font-medium text-secondary transition-all duration-200 hover:bg-secondary/20"
                >
                  Features
                </Link>
                <Link 
                  to="/#pharmacies" 
                  className="inline-flex items-center justify-center rounded-full bg-secondary/10 px-6 py-2.5 text-sm font-medium text-secondary transition-all duration-200 hover:bg-secondary/20"
                >
                  For Pharmacies
                </Link>
                <Link 
                  to="/terms-of-service" 
                  className="inline-flex items-center justify-center rounded-full bg-secondary/10 px-6 py-2.5 text-sm font-medium text-secondary transition-all duration-200 hover:bg-secondary/20"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default PrivacyPolicyPage;