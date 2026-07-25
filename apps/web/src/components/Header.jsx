import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from '@/components/ui/dropdown-menu';
import { Menu, ChevronDown, User, Store } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/#features' },
    { name: 'For Pharmacies', path: '/#pharmacies' },
    { name: 'Download', path: '/download' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/' && !location.hash;
    if (path.startsWith('/#')) return location.pathname === '/' && location.hash === path.substring(1);
    return location.pathname === path;
  };

  const handleNavClick = (e, path) => {
    // If it's a hash link and we are already on the home page, scroll smoothly
    if (path.startsWith('/#') && location.pathname === '/') {
      e.preventDefault();
      const id = path.substring(2); // Remove '/#'
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Update URL hash without jumping
        window.history.pushState(null, '', path);
      }
    }
    // Close mobile menu if open
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2.5 transition-all duration-200 hover:opacity-80">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl shadow-sm overflow-hidden">
              <img 
                src="https://horizons-cdn.hostinger.com/4dc3848b-afbb-421d-82ee-cb0635979a1a/d0f1b68093221dd97dc2dcd04becca36.png" 
                alt="PillPointer logo"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="text-2xl font-bold tracking-tight text-secondary">PillPointer</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`text-sm font-medium transition-all duration-200 hover:text-primary ${
                  isActive(link.path)
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] rounded-full px-6 gap-2 shadow-sm">
                  Download App
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52 rounded-xl p-1.5">
                <DropdownMenuItem asChild className="cursor-pointer rounded-lg p-2.5 transition-colors focus:bg-primary/10 focus:text-primary">
                  <Link to="/download" className="flex items-center gap-3">
                    <User className="h-4 w-4 text-primary" />
                    <span className="font-medium">Users App</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="cursor-pointer rounded-lg p-2.5 transition-colors focus:bg-primary/10 focus:text-primary">
                  <Link to="/download" className="flex items-center gap-3">
                    <Store className="h-4 w-4 text-primary" />
                    <span className="font-medium">Pharmacy App</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-secondary hover:bg-muted transition-all duration-200">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l flex flex-col">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <nav className="flex flex-col gap-6 mt-12 flex-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`text-lg font-medium transition-all duration-200 hover:text-primary ${
                      isActive(link.path) ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <div className="pt-6 border-t mt-auto mb-8">
                  <div className="flex flex-col gap-3">
                    <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Download App</span>
                    <Button asChild variant="outline" className="w-full justify-start gap-3 h-14 rounded-xl border-primary/20 hover:bg-primary/5 transition-all duration-200" onClick={() => setIsOpen(false)}>
                      <Link to="/download">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <User className="h-4 w-4" />
                        </div>
                        <span className="text-base font-medium text-secondary">Users App</span>
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full justify-start gap-3 h-14 rounded-xl border-primary/20 hover:bg-primary/5 transition-all duration-200" onClick={() => setIsOpen(false)}>
                      <Link to="/download">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Store className="h-4 w-4" />
                        </div>
                        <span className="text-base font-medium text-secondary">Pharmacy App</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;