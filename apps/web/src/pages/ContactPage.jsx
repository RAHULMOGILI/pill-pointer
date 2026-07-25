import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact PillPointer</title>
        <meta name="description" content="Get in touch with the PillPointer team. We're here to help with any questions or concerns." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{letterSpacing: '-0.02em'}}>Contact us</h1>
            <p className="text-lg text-muted-foreground">
              Content coming soon. Reach out to our support team for assistance with the PillPointer app.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;