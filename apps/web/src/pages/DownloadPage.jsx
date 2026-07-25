import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { User, Store, ExternalLink } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const USER_APP_URL = 'https://play.google.com/store/apps/details?id=com.pillpointer.pharmacy';
const PHARMACY_APP_URL = 'https://play.google.com/store/apps/details?id=com.pillpointer.pharmacy';
const LOGO = 'https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/d0f1b68093221dd97dc2dcd04becca36.png';

const apps = [
  {
    icon: User,
    name: 'PillPointer - User App',
    desc: 'Find medicines, compare pharmacies, and never miss a dose.',
    url: USER_APP_URL,
  },
  {
    icon: Store,
    name: 'PillPointer - Pharmacy App',
    desc: 'Manage inventory, process orders, and grow your pharmacy.',
    url: PHARMACY_APP_URL,
  },
];

const DownloadPage = () => {
  return (
    <>
      <Helmet>
        <title>Download PillPointer</title>
        <meta name="description" content="Download the PillPointer User App or Pharmacy App from the Google Play Store." />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-muted/40">
        <Header />

        <main className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-lg border border-border overflow-hidden">
                <img src={LOGO} alt="PillPointer logo" className="h-14 w-14 object-contain" />
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">Download PillPointer</h1>
              <p className="mt-3 text-muted-foreground">Choose the app that's right for you.</p>
            </div>

            <div className="space-y-5">
              {apps.map((app, i) => {
                const Icon = app.icon;
                return (
                  <motion.div
                    key={app.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                    className="rounded-2xl bg-white p-6 shadow-sm border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-lg font-bold text-secondary leading-tight">{app.name}</h2>
                        <p className="text-sm text-muted-foreground mt-0.5">{app.desc}</p>
                      </div>
                    </div>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary/90 active:scale-[0.98]"
                    >
                      Go to Play Store
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-8 text-center text-xs text-muted-foreground">Available on Android via Google Play.</p>
          </motion.div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default DownloadPage;
