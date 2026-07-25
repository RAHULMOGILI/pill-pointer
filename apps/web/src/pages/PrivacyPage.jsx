import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const PrivacyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - PillPointer</title>
        <meta name="description" content="Read PillPointer's privacy policy to understand how we protect and handle your personal information." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{letterSpacing: '-0.02em'}}>Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">
              Content coming soon. Our privacy policy will detail how we collect, use, and protect your personal information.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default PrivacyPage;