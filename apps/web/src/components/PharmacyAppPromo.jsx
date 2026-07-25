import React from 'react';
import { Smartphone, Store } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const PharmacyAppPromo = () => {
  const playStoreUrl = "https://play.google.com/store/apps/details?id=com.pillpointer.pharmacy";
  // Generates a high-quality QR code using a reliable API, colored with the primary brand teal.
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(playStoreUrl)}&color=0891B2&bgcolor=ffffff&margin=10`;

  return (
    <Card className="overflow-hidden border-none shadow-xl bg-[hsl(var(--pharmacy-bg))] relative">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[hsl(var(--pharmacy-accent))]"></div>
      <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="flex-1 text-center md:text-left space-y-6">
          <div className="inline-flex items-center justify-center p-3 rounded-xl bg-white shadow-sm mb-2">
            <Store className="h-8 w-8 text-[hsl(var(--pharmacy-accent))]" />
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-secondary tracking-tight mb-4">
              Download PillPointer Pharmacy App
            </h3>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mx-auto md:mx-0">
              Manage prescriptions on the go, update your real-time inventory, and connect with patients in your community instantly.
            </p>
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-center bg-white p-6 rounded-2xl shadow-sm border border-border/50">
          <span className="text-sm font-bold text-secondary mb-3 uppercase tracking-wider">
            Scan to Download
          </span>
          {/* Responsive sizing: ~120px on mobile, ~180px on desktop */}
          <div className="relative w-[120px] h-[120px] md:w-[180px] md:h-[180px] mb-4 p-2 border-2 border-dashed border-[hsl(var(--pharmacy-accent))/30] rounded-xl">
            <img 
              src={qrCodeUrl} 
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

      </CardContent>
    </Card>
  );
};

export default PharmacyAppPromo;