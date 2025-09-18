import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navigation } from "@/components/ui/navigation";
import Home from "@/pages/home";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Privacy from "@/pages/privacy";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/privacy" component={Privacy} />
        <Route component={NotFound} />
      </Switch>
      
      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="text-2xl font-bold text-accent" data-testid="footer-logo-tap">TAP</div>
                <div className="ml-2 text-sm" data-testid="footer-logo-property">Property</div>
              </div>
              <p className="text-sm text-gray-300 mb-4">
                Guaranteed rent, zero headaches. Professional property management across the UK.
              </p>
              <div className="flex space-x-4">
                <i className="fab fa-facebook text-gray-300 hover:text-accent cursor-pointer"></i>
                <i className="fab fa-twitter text-gray-300 hover:text-accent cursor-pointer"></i>
                <i className="fab fa-linkedin text-gray-300 hover:text-accent cursor-pointer"></i>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-accent">Guaranteed Rent</a></li>
                <li><a href="#" className="hover:text-accent">Property Management</a></li>
                <li><a href="#" className="hover:text-accent">Tenant Screening</a></li>
                <li><a href="#" className="hover:text-accent">Maintenance Services</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/about" className="hover:text-accent">About Us</a></li>
                <li><a href="/contact" className="hover:text-accent">Contact</a></li>
                <li><a href="#" className="hover:text-accent">Careers</a></li>
                <li><a href="#" className="hover:text-accent">News</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/privacy" className="hover:text-accent">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-accent">Terms of Service</a></li>
                <li><a href="#" className="hover:text-accent">GDPR Compliance</a></li>
                <li><a href="#" className="hover:text-accent">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-sm text-gray-300">
              © 2024 TAP Property Ltd. All rights reserved. | Registered in England and Wales: 12345678
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
