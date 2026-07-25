import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const TermsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - PillPointer</title>
        <meta name="description" content="Review PillPointer's terms of service and user agreement for using our medicine locator app." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{letterSpacing: '-0.02em'}}>Terms of Service</h1>
            <p className="text-lg text-muted-foreground">
              Content coming soon. Our terms of service will outline the rules and guidelines for using PillPointer.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default TermsPage;