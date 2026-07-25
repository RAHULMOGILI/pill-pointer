import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Search, MapPin, Bell, ShoppingCart, Clock, AlertCircle, Heart, ThumbsUp, User, Users, UserPlus, Briefcase, Database, TrendingUp, AlertTriangle, ClipboardList, Cloud, CreditCard, BarChart, ShieldCheck, Smartphone } from 'lucide-react';

const HomePage = () => {
  const location = useLocation();
  const playStoreUrl = "https://play.google.com/store/apps/details?id=com.pillpointer.pharmacy";

  // Handle scrolling to hash links when navigating from other pages
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1); // remove '#'
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // slight delay to ensure DOM is ready
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const keyFeatures = [{
    icon: Search,
    title: 'FIND FAST',
    description: 'Search for medicines instantly and check real-time stock availability at nearby pharmacies.'
  }, {
    icon: MapPin,
    title: 'CLOSEST OPTIONS',
    description: 'Locate the nearest pharmacies, compare distances, prices, and confirm availability before you go.'
  }, {
    icon: Bell,
    title: 'SMART REMINDERS',
    description: 'Set up timely reminders for your daily doses and get notified when it\'s time for a refill.'
  }, {
    icon: ShoppingCart,
    title: 'EASY ORDER',
    description: 'Reserve or order your medicines directly through the app for quick pickup or home delivery.'
  }];
  
  const benefits = [{
    icon: Clock,
    title: 'SAVES TIME',
    desc: 'No more calling multiple stores.'
  }, {
    icon: AlertCircle,
    title: 'EMERGENCY READY',
    desc: 'Find critical meds instantly.'
  }, {
    icon: Heart,
    title: 'STAY HEALTHY',
    desc: 'Never miss a dose again.'
  }, {
    icon: ThumbsUp,
    title: 'BETTER CHOICES',
    desc: 'Compare prices easily.'
  }];
  
  const personas = [{
    icon: User,
    title: 'Patients',
    desc: 'Manage prescriptions and find meds fast.'
  }, {
    icon: Users,
    title: 'Caregivers',
    desc: 'Coordinate care for loved ones effortlessly.'
  }, {
    icon: UserPlus,
    title: 'Seniors',
    desc: 'Simple interface for easy medication tracking.'
  }, {
    icon: Briefcase,
    title: 'Busy Lives',
    desc: 'Save time with quick reservations and reminders.'
  }];
  
  const pharmacyFeatures = [{
    icon: Database,
    title: 'Real-time Inventory'
  }, {
    icon: TrendingUp,
    title: 'Stock Insights'
  }, {
    icon: AlertTriangle,
    title: 'Low Stock Alerts'
  }, {
    icon: Search,
    title: 'Easy Search'
  }, {
    icon: ClipboardList,
    title: 'Order Management'
  }, {
    icon: Cloud,
    title: 'Cloud Sync'
  }, {
    icon: CreditCard,
    title: 'Billing Dashboard'
  }, {
    icon: BarChart,
    title: 'Revenue Dashboard'
  }];

  return (
    <>
      <Helmet>
        <title>PillPointer - Find Medicines. Save Time. Take Care.</title>
        <meta name="description" content="PillPointer helps you find medicine availability at nearby pharmacies in real-time and never miss your dose." />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        
        {/* 1. HERO SECTION */}
        <section className="relative min-h-[90dvh] flex items-center justify-center overflow-hidden bg-secondary">
          <div className="absolute inset-0 z-0">
            <img src="https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/809c266ee860dae542ec4ede2073976d.png" alt="Professional pharmacy background" className="w-full h-full object-cover opacity-30 mix-blend-overlay" />
            <div className="absolute inset-0 bg-gradient-to-b from-secondary/90 via-secondary/80 to-secondary"></div>
          </div>

          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="max-w-4xl mx-auto">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                Find Medicines.<br />
                <span className="text-primary">Save Time.</span> Take Care.
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
                PillPointer helps you find medicine availability at nearby pharmacies in real-time and never miss your dose.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
                <div className="bg-white/10 p-4 rounded-3xl backdrop-blur-sm border border-white/20 flex flex-col items-center">
                  <span className="text-sm font-semibold text-white/90 mb-3 tracking-wider uppercase">Scan to get started</span>
                  <div className="bg-white p-2 rounded-xl mb-3">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(playStoreUrl)}&color=0891B2&bgcolor=ffffff&margin=5`}
                      alt="QR Code"
                      className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] object-contain"
                    />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white font-medium">
                    <Smartphone className="h-4 w-4" /> Available on Android
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </section>

        {/* 2. KEY FEATURES SECTION */}
        <section id="features" className="py-24 bg-background scroll-mt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {keyFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <Card className="h-full border-none shadow-lg bg-white hover:shadow-xl transition-all duration-300 group rounded-2xl overflow-hidden">
                      <CardContent className="p-8 md:p-10">
                        <div className="flex flex-col gap-6">
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                            <Icon className="h-8 w-8" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-secondary mb-3 tracking-tight">{feature.title}</h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. WHY PILLPOINTER SECTION */}
        <section className="py-24 bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Why PillPointer?</h2>
              <div className="h-1.5 w-24 bg-primary mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20 text-primary mb-6">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                    <p className="text-white/70">{benefit.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. FOR EVERYONE WHO CARES SECTION */}
        <section className="py-24 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6 tracking-tight">For Everyone Who Cares</h2>
              <p className="text-xl text-muted-foreground">Designed to support every step of the healthcare journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-20">
              {personas.map((persona, index) => {
                const Icon = persona.icon;
                return (
                  <Card key={index} className="border-none shadow-sm bg-white">
                    <CardContent className="p-6 flex items-center gap-6">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-secondary mb-1">{persona.title}</h3>
                        <p className="text-muted-foreground">{persona.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Trust Message */}
            <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border text-center">
              <ShieldCheck className="h-16 w-16 text-primary mx-auto mb-6" />
              <h3 className="text-2xl md:text-3xl font-bold text-secondary mb-8">Trusted. Secure. Reliable.</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <p className="text-muted-foreground font-medium">End-to-end encryption for all personal health data.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <p className="text-muted-foreground font-medium">Strict adherence to healthcare privacy regulations.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                  <p className="text-muted-foreground font-medium">Secure payment processing for all transactions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PHARMACY APP FEATURES SECTION */}
        <section id="pharmacies" className="py-24 bg-background overflow-hidden scroll-mt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4 tracking-tight">PillPointer Pharmacy App</h2>
                <h3 className="text-2xl text-primary font-semibold mb-6">Manage. Track. Serve Better.</h3>
                <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                  Empower your pharmacy with our comprehensive management suite. Streamline inventory, process orders efficiently, and gain valuable insights to grow your business while providing better care to your community.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  {pharmacyFeatures.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border/50">
                        <Icon className="h-5 w-5 text-primary shrink-0" />
                        <span className="font-medium text-secondary text-sm">{feature.title}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
                <img src="https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/809c266ee860dae542ec4ede2073976d.png" alt="Pharmacy App Dashboard Interface" className="rounded-3xl shadow-2xl border border-border object-cover aspect-[4/3]" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 6. CALL-TO-ACTION SECTION */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto bg-secondary rounded-[2.5rem] p-10 md:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="text-center md:text-left flex-1">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                  Ready to transform your pharmacy?
                </h2>
                <p className="text-xl text-white/80">
                  Join the network today and grow with smarter inventory visibility.
                </p>
              </div>
              
              <div className="shrink-0 bg-white p-6 rounded-2xl shadow-inner flex flex-col items-center">
                <span className="text-sm font-bold text-secondary mb-3 uppercase tracking-wider">
                  Scan to Download
                </span>
                <div className="relative w-[120px] h-[120px] md:w-[180px] md:h-[180px] mb-4 p-2 border-2 border-dashed border-primary/30 rounded-xl">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(playStoreUrl)}&color=0891B2&bgcolor=ffffff&margin=10`}
                    alt="QR Code to download PillPointer Pharmacy App" 
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Smartphone className="h-4 w-4" />
                  <span>Available on Android</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;