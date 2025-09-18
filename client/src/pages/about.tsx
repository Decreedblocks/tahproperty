import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye } from "lucide-react";

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="about-hero-title">
              About TAP Property
            </h1>
            <p className="text-xl text-muted-foreground" data-testid="about-hero-subtitle">
              We're transforming property management across the UK with our innovative approach to guaranteed rental income and hassle-free property ownership.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <Card className="bg-primary/5 border-primary/10" data-testid="card-mission">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <Target className="text-primary h-8 w-8" />
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To revolutionize property management by providing landlords with guaranteed rental income and complete peace of mind. We believe property ownership should be a passive investment that generates reliable returns without the traditional headaches of tenant management, maintenance issues, or vacancy periods.
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Card className="bg-accent/5 border-accent/10" data-testid="card-vision">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <Eye className="text-accent h-8 w-8" />
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">Our Vision</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    To become the UK's leading property management company, setting new standards for transparency, reliability, and landlord satisfaction. We envision a future where every property owner can enjoy the benefits of real estate investment without any of the traditional challenges.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-16 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="process-title">
              How We Work
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="process-subtitle">
              Our proven 4-step process ensures your property is in safe hands
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="step-1">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Property Assessment</h3>
              <p className="text-muted-foreground">We evaluate your property and provide a guaranteed rent quote</p>
            </div>
            
            <div className="text-center" data-testid="step-2">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-accent-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Agreement Setup</h3>
              <p className="text-muted-foreground">We sign a long-term lease directly with you as the landlord</p>
            </div>
            
            <div className="text-center" data-testid="step-3">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Tenant Placement</h3>
              <p className="text-muted-foreground">We find and vet reliable professional tenants for your property</p>
            </div>
            
            <div className="text-center" data-testid="step-4">
              <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-4">Ongoing Management</h3>
              <p className="text-muted-foreground">We handle all maintenance, tenant relations, and rent collection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="team-title">
              Our Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="team-subtitle">
              Experienced professionals dedicated to your success
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="team-member-james">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="CEO portrait" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-semibold mb-2">James Mitchell</h3>
              <p className="text-primary font-medium mb-2">Chief Executive Officer</p>
              <p className="text-muted-foreground text-sm">15+ years in UK property management and investment</p>
            </div>
            
            <div className="text-center" data-testid="team-member-sarah">
              <img 
                src="https://images.unsplash.com/photo-1494790108755-2616c26a7fb8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Operations Director portrait" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-semibold mb-2">Sarah Thompson</h3>
              <p className="text-primary font-medium mb-2">Director of Operations</p>
              <p className="text-muted-foreground text-sm">Expert in property maintenance and tenant relations</p>
            </div>
            
            <div className="text-center" data-testid="team-member-david">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Finance Director portrait" 
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" 
              />
              <h3 className="text-xl font-semibold mb-2">David Williams</h3>
              <p className="text-primary font-medium mb-2">Finance Director</p>
              <p className="text-muted-foreground text-sm">Chartered accountant specializing in property investments</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
