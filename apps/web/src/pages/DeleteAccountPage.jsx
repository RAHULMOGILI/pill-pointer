import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Copy, Check, Mail, Clock, Shield, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const DeleteAccountPage = () => {
  const [copied, setCopied] = useState(false);
  const supportEmail = 'support@pillpointer.in';

  const handleCopy = () => {
    navigator.clipboard.writeText(supportEmail);
    setCopied(true);
    toast.success('Email address copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Helmet>
        <title>Delete Account Request - PillPointer</title>
        <meta name="description" content="Request account deletion and data removal from PillPointer." />
      </Helmet>
      
      <div className="min-h-screen flex flex-col bg-muted/30">
        <Header />
        
        <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl mx-auto space-y-8">
            
            <div className="text-center space-y-4 mb-10">
              <h1 className="text-3xl md:text-5xl font-bold text-secondary tracking-tight">
                Delete Account Request
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We're sorry to see you go. If you wish to delete your PillPointer account and associated data, please follow the instructions below.
              </p>
            </div>

            <Card className="border-border shadow-lg overflow-hidden">
              <CardHeader className="bg-secondary/5 border-b border-border/50 pb-8 pt-8">
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-secondary">Delete Account Request</CardTitle>
                </div>
                <p className="text-muted-foreground ml-13 pl-13">
                  Users can request account deletion by emailing:
                </p>
              </CardHeader>
              
              <CardContent className="p-8 space-y-10">
                {/* Email Display */}
                <div className="flex flex-col sm:flex-row items-center justify-between bg-muted rounded-xl p-4 border border-border">
                  <span className="text-lg font-medium text-secondary mb-4 sm:mb-0 sm:pl-4 select-all">
                    {supportEmail}
                  </span>
                  <Button 
                    onClick={handleCopy}
                    variant="outline"
                    className="w-full sm:w-auto bg-white hover:bg-muted/80 transition-all duration-200 gap-2 border-border text-secondary font-medium"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-green-600" />
                        <span className="text-green-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Email
                      </>
                    )}
                  </Button>
                </div>

                {/* Requirements */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-secondary flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-primary" />
                    Include in your email:
                  </h3>
                  <ul className="space-y-3 ml-2">
                    <li className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-muted-foreground">Your <strong className="text-secondary font-semibold">registered phone/email</strong> address</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                      <span className="text-muted-foreground">A clear <strong className="text-secondary font-semibold">deletion request</strong> statement</span>
                    </li>
                  </ul>
                </div>

                {/* Timeline */}
                <div className="bg-secondary/5 rounded-xl p-6 border border-secondary/10">
                  <h3 className="text-lg font-semibold text-secondary flex items-center gap-2 mb-3">
                    <Clock className="h-5 w-5 text-primary" />
                    Data Deletion Timeline
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All personal account data will be deleted within <strong className="text-secondary">7 business days</strong> except data required for legal compliance and fraud prevention.
                  </p>
                  
                  <div className="mt-6 flex items-start gap-3 text-sm text-muted-foreground border-t border-border/50 pt-6">
                    <Shield className="h-5 w-5 text-muted-foreground shrink-0" />
                    <p>Your privacy and data security are our top priority. Once the deletion process is complete, it cannot be undone and all active services linked to your account will be terminated.</p>
                  </div>
                </div>
                
              </CardContent>
            </Card>
            
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default DeleteAccountPage;