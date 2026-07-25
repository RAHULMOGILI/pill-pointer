import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About PillPointer</title>
        <meta name="description" content="Learn more about PillPointer and our mission to make medicine accessible to everyone." />
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{letterSpacing: '-0.02em'}}>About PillPointer</h1>
            <p className="text-lg text-muted-foreground">
              Content coming soon. Learn about our mission to connect patients with nearby pharmacies and make medicine more accessible.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutPage;