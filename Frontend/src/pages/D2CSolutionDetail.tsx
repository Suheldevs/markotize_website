import { useParams, Link } from "react-router-dom";
import { getD2CServiceBySlug } from "@/data/D2CSolutions.data.js";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { RequestDemoModal } from "@/components/RequestDemoModal";
import {
  CheckCircle2, ArrowRight, Sparkles, TrendingUp,
  Shield, Clock, Star, ChevronRight, Play, Zap, Check,
  Users, Award, Target, Rocket
} from "lucide-react";
import * as LucideIcons from "lucide-react";

export default function D2CSolutionDetail() {
  const { slug } = useParams();
  const data = getD2CServiceBySlug(slug);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Sparkles className="w-12 h-12 text-muted-foreground mx-auto" />
          <h2 className="text-2xl font-bold">Service Not Found</h2>
          <Button onClick={() => window.history.back()}>
            <ChevronRight className="w-4 h-4 mr-2 rotate-180" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const IconComponent = LucideIcons[data.icon] || LucideIcons.Rocket;

  return (
    <div className="relative min-h-screen bg-background">

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-grid-slate-900/[0.02] bg-[size:32px_32px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Hero Section - Enhanced */}
      <section className="relative pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">

          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: Content */}
            <div className="space-y-6">

              {/* Icon + Badge */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/60 flex items-center justify-center shadow-xl animate-pulse">
                  <IconComponent className="w-8 h-8 text-primary-foreground" />
                </div>
                <Badge variant="secondary" className="px-4 py-2 text-sm font-bold">
                  <Zap className="w-4 h-4 mr-2 inline" />
                  D2C Solution
                </Badge>
              </div>

              {/* Title */}
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                  {data.title}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {data.description}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="gap-2 shadow-xl hover:shadow-2xl transition-all group"
                >
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Book a Demo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="gap-2"
                >
                  Explore Features
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>

              {/* Trust Indicators - Enhanced */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                  <CheckCircle2 className="w-8 h-8 text-green-500 mb-2" />
                  <span className="text-2xl font-black">500+</span>
                  <span className="text-xs text-muted-foreground">Happy Clients</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                  <Shield className="w-8 h-8 text-blue-500 mb-2" />
                  <span className="text-2xl font-black">100%</span>
                  <span className="text-xs text-muted-foreground">Satisfaction</span>
                </div>
                <div className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                  <Clock className="w-8 h-8 text-orange-500 mb-2" />
                  <span className="text-2xl font-black">24/7</span>
                  <span className="text-xs text-muted-foreground">Support</span>
                </div>
              </div>
            </div>

            {/* Right: Image with Overlay */}
            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-3xl overflow-hidden border-2 border-primary/20 shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                {/* Floating Stats */}
                <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3">
                  <div className="bg-background/90 backdrop-blur-sm rounded-xl p-4 border border-border">
                    <div className="text-2xl font-black text-primary">98%</div>
                    <div className="text-xs text-muted-foreground">Success Rate</div>
                  </div>
                  <div className="bg-background/90 backdrop-blur-sm rounded-xl p-4 border border-border">
                    <div className="text-2xl font-black text-primary">5+</div>
                    <div className="text-xs text-muted-foreground">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced Grid */}
      <section id="features" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Sparkles className="w-4 h-4 mr-2 inline" />
                Core Capabilities
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black">
                Powerful <span className="text-primary">Features</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to dominate your market and achieve exceptional results
              </p>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.features.map((feature, index) => {
                const FeatureIcon = LucideIcons[feature.icon] || LucideIcons.Sparkles;

                return (
                  <Card
                    key={index}
                    className="group hover:shadow-2xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
                  >
                    <CardContent className="p-6 space-y-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all">
                        <FeatureIcon className="w-7 h-7 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section - Timeline Style */}
      <section id="process" className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Target className="w-4 h-4 mr-2 inline" />
                Our Methodology
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black">
                How We <span className="text-primary">Deliver</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our proven 4-step process ensures exceptional results every time
              </p>
            </div>

            {/* Steps - Timeline */}
            <div className="relative space-y-8">
              {/* Vertical Line */}
              <div className="hidden md:block absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

              {data.processSteps.map((step, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:border-primary/50">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      {/* Step Number */}
                      <div className="flex-shrink-0 relative">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-2xl font-black text-primary-foreground shadow-lg">
                          {step.step}
                        </div>
                        {index < data.processSteps.length - 1 && (
                          <div className="hidden md:block absolute top-20 left-1/2 w-0.5 h-16 bg-primary/20 -translate-x-1/2" />
                        )}
                      </div>

                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between flex-wrap gap-3">
                          <h3 className="text-2xl font-bold">{step.title}</h3>
                          <Badge variant="secondary" className="text-sm">
                            Step {step.step} of {data.processSteps.length}
                          </Badge>
                        </div>
                        <p className="text-base text-muted-foreground leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Benefits Section - Enhanced Cards */}
      <section id="benefits" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Award className="w-4 h-4 mr-2 inline" />
                Why Choose Us
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black">
                Key <span className="text-primary">Benefits</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Experience the advantages that set us apart from the competition
              </p>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                        <Check className="w-5 h-5 text-primary group-hover:text-primary-foreground" />
                      </div>
                      <p className="text-sm font-semibold leading-relaxed">
                        {benefit}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section - Enhanced */}
      <section className="py-12 border-y bg-gradient-to-r from-muted/20 to-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold">Technologies We Use</h3>
              <p className="text-sm text-muted-foreground">Industry-leading tools and platforms for optimal results</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {data.technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-6 py-3 text-base font-bold hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110 cursor-pointer"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section - Enhanced */}
      <section id="pricing" className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Star className="w-4 h-4 mr-2 inline" />
                Flexible Plans
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black">
                Choose Your <span className="text-primary">Package</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Transparent pricing that scales with your business needs
              </p>
            </div>

            {/* Pricing Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(data.pricing).map(([tier, price], index) => {
                const isPopular = tier === "growth";

                return (
                  <Card
                    key={tier}
                    className={`relative hover:shadow-2xl transition-all duration-300 ${isPopular ? "border-primary border-2 shadow-xl scale-105 md:scale-110" : "hover:-translate-y-2"
                      }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <Badge className="px-4 py-2 shadow-lg text-sm font-bold">
                          <Star className="w-4 h-4 mr-1 fill-current" />
                          Most Popular
                        </Badge>
                      </div>
                    )}

                    <CardContent className="p-8 text-center space-y-6">
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold capitalize text-muted-foreground">{tier}</h3>
                        <div className="text-4xl font-black text-primary">
                          3000
                        </div>
                      </div>

                      <Button
                        size="lg"
                        onClick={() => setIsDemoModalOpen(true)}
                        variant={isPopular ? "default" : "outline"}
                        className="w-full group"
                      >
                        Get Started
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>

                      <p className="text-xs text-muted-foreground">
                        {tier === "starter" && "Perfect for small businesses"}
                        {tier === "growth" && "Best for growing companies"}
                        {tier === "enterprise" && "Tailored for large organizations"}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - New */}
      <section className="py-12 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-2">
                <div className="text-5xl font-black text-primary">500+</div>
                <div className="text-sm text-muted-foreground font-medium">Projects Delivered</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-5xl font-black text-primary">98%</div>
                <div className="text-sm text-muted-foreground font-medium">Client Satisfaction</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-5xl font-black text-primary">5+</div>
                <div className="text-sm text-muted-foreground font-medium">Years Experience</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-5xl font-black text-primary">24/7</div>
                <div className="text-sm text-muted-foreground font-medium">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Enhanced */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black">
                Ready to <span className="text-primary">Transform</span> Your Business?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join 500+ successful brands who chose our expertise to achieve their digital goals
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => setIsDemoModalOpen(true)}
                className="gap-2 shadow-2xl hover:shadow-3xl transition-all text-lg px-8 py-6 group"
              >
                <Rocket className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6"
              >
                <Users className="w-5 h-5 mr-2" />
                Talk to Expert
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Free consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Setup in 48 hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RequestDemoModal
        open={isDemoModalOpen}
        onOpenChange={setIsDemoModalOpen}
      />
    </div>
  );
}
