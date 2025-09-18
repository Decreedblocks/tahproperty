import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Shield, Wrench, Users } from "lucide-react";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-800 text-primary-foreground">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
             style={{backgroundImage: "url('https://images.unsplash.com/photo-1513584684374-8bab748fbf90?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"}}></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6" data-testid="hero-title">
              Guarantee Rent, <span className="text-accent">Zero Headaches</span> with TAP Property
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90" data-testid="hero-subtitle">
              Let your property be without lifting a finger. We lease your home long-term, take on full responsibility for maintenance, and sublet to reliable professionals.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8 border border-white/20">
              <p className="text-lg font-semibold" data-testid="hero-guarantee">
                You get a guaranteed monthly income — even if the property is empty.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-8 py-4" data-testid="button-get-started">
                  Get Started Today
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold text-lg px-8 py-4" data-testid="button-learn-more">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="features-title">
              Why Choose TAP Property?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="features-subtitle">
              We take the stress out of property management with our comprehensive service.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 shadow-lg border border-border" data-testid="card-guaranteed-income">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                  <Shield className="text-primary h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Guaranteed Income</h3>
                <p className="text-muted-foreground">Receive your rent every month, regardless of vacancy periods. We guarantee your income stream.</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 shadow-lg border border-border" data-testid="card-full-maintenance">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                  <Wrench className="text-accent h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Full Maintenance</h3>
                <p className="text-muted-foreground">We handle all repairs, maintenance, and property upkeep. No more emergency call-outs for you.</p>
              </CardContent>
            </Card>
            
            <Card className="p-8 shadow-lg border border-border" data-testid="card-vetted-tenants">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                  <Users className="text-green-600 h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Vetted Tenants</h3>
                <p className="text-muted-foreground">We carefully screen and place reliable professionals who will treat your property with respect.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Property Showcase */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="portfolio-title">
              Our Property Portfolio
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="portfolio-subtitle">
              From modern apartments to traditional houses across the UK
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden shadow-lg border border-border" data-testid="card-london-apartments">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Modern London apartment interior" 
                className="w-full h-48 object-cover" 
              />
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">London Apartments</h3>
                <p className="text-muted-foreground">Modern city living with premium finishes</p>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden shadow-lg border border-border" data-testid="card-family-houses">
              <img 
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Traditional UK house exterior" 
                className="w-full h-48 object-cover" 
              />
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Family Houses</h3>
                <p className="text-muted-foreground">Spacious homes perfect for professionals</p>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden shadow-lg border border-border" data-testid="card-premium-interiors">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Modern UK kitchen interior" 
                className="w-full h-48 object-cover" 
              />
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Premium Interiors</h3>
                <p className="text-muted-foreground">High-quality furnishings and appliances</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6" data-testid="cta-title">Ready to Get Started?</h2>
          <p className="text-xl mb-8" data-testid="cta-subtitle">Join hundreds of property owners who trust TAP Property with their investments.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-8 py-4" data-testid="button-contact-us">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
