import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Calendar, FileText, Pill, Shield, Clock, Users } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: FileText,
      title: "Medical Records",
      description: "Store and manage all your health records from different hospitals and doctors in one secure place",
    },
    {
      icon: Pill,
      title: "Medication Tracking",
      description: "Keep track of your current medications, dosages, and schedules with intelligent reminders",
    },
    {
      icon: Calendar,
      title: "Appointment Management",
      description: "Book and manage appointments with healthcare providers seamlessly",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your health data is encrypted and stored securely with industry-standard protection",
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Access your health information anytime, anywhere from any device",
    },
    {
      icon: Users,
      title: "Family Care",
      description: "Manage health records for your entire family from a single account",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero border-b border-border">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-6">
              <Heart className="h-12 w-12 text-primary" />
              <h1 className="text-5xl md:text-6xl font-bold text-foreground">HealthHub</h1>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Your Complete Health Management Solution
            </p>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Manage your medical records, track medications, and book appointments - all in one secure, easy-to-use platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8">
                <Link to="/auth">Get Started Free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8">
                <Link to="/auth">Sign In</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Better Health Management
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              HealthHub brings together all your healthcare needs into one comprehensive platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <feature.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of patients who trust HealthHub for their healthcare management
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link to="/auth">Create Your Free Account</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-foreground">HealthHub</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © 2024 HealthHub. Your trusted healthcare partner.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
