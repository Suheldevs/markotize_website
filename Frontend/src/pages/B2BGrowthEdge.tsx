import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { RequestDemoModal } from "@/components/RequestDemoModal";
import {
  CheckCircle2, ArrowRight, Sparkles, TrendingUp,
  Shield, Clock, Star, ChevronRight, Play, Zap, Check,
  Users, Award, Target, BarChart3, LineChart
} from "lucide-react";

export default function B2BGrowthEdge() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState("monthly");

  const data = {
    title: "GrowthEdge",
    subtitle: "Advanced Services",
    description: "Designed for growing businesses ready to scale. GrowthEdge combines advanced marketing automation, conversion optimization, and multi-channel campaigns to accelerate growth and maximize ROI across digital channels.",
    icon: BarChart3,
    image: "/images/b2b/growthedge.jpg",

    features: [
      {
        icon: "TrendingUp",
        title: "Advanced SEO & Content",
        desc: "Comprehensive SEO strategy with keyword research, technical optimization, backlink building, and 8 blog posts per month for organic growth."
      },
      {
        icon: "Target",
        title: "Paid Advertising Campaigns",
        desc: "Google Ads, Facebook Ads, and LinkedIn campaigns with A/B testing, audience targeting, and ROI optimization (up to ₹50k ad spend)."
      },
      {
        icon: "Zap",
        title: "Marketing Automation",
        desc: "Lead scoring, drip campaigns, automated workflows, CRM integration, and personalized customer journeys using HubSpot or similar tools."
      },
      {
        icon: "Video",
        title: "Video Marketing",
        desc: "4 professional videos per month including product demos, testimonials, and social media reels with editing and optimization."
      },
      {
        icon: "Users",
        title: "Community Management",
        desc: "Active social media engagement, comment management, influencer outreach, and monthly growth campaigns across all platforms."
      },
      {
        icon: "LineChart",
        title: "Conversion Optimization",
        desc: "Landing page optimization, A/B testing, heatmap analysis, checkout optimization, and quarterly CRO audits to boost conversions."
      }
    ],

    pricing: {
      monthly: "₹45,000",
      quarterly: "₹1,20,000",
      halfYearly: "₹2,25,000",
      annually: "₹4,05,000",
      savings: {
        quarterly: "11%",
        halfYearly: "17%",
        annually: "25%"
      }
    },

    included: [
      "Everything in LaunchPad, plus:",
      "Advanced SEO + 8 blogs/month",
      "Google & Facebook Ads management",
      "Marketing automation setup",
      "4 professional videos/month",
      "20 social posts + daily engagement",
      "Lead generation campaigns",
      "Conversion rate optimization",
      "Weekly performance reports",
      "Dedicated account manager",
      "Priority support (4-hour response)"
    ],

    idealFor: "Growing Businesses, E-commerce Stores, D2C Brands"
  };

  const getPricePerMonth = (cycle) => {
    const prices = {
      monthly: parseInt(data.pricing.monthly.replace(/[^0-9]/g, '')),
      quarterly: parseInt(data.pricing.quarterly.replace(/[^0-9]/g, '')) / 3,
      halfYearly: parseInt(data.pricing.halfYearly.replace(/[^0-9]/g, '')) / 6,
      annually: parseInt(data.pricing.annually.replace(/[^0-9]/g, '')) / 12,
    };
    return Math.round(prices[cycle]);
  };

  return (
    <div className="relative min-h-screen bg-background">

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-grid-slate-900/[0.02] bg-[size:32px_32px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">

          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: Content */}
            <div className="space-y-6">

              {/* Icon + Badge */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/60 flex items-center justify-center shadow-xl">
                  <BarChart3 className="w-8 h-8 text-primary-foreground" />
                </div>
                <Badge variant="secondary" className="px-4 py-2 text-sm font-bold">
                  <Zap className="w-4 h-4 mr-2 inline" />
                  {data.subtitle}
                </Badge>
              </div>

              {/* Title */}
              <div className="space-y-4">
                <h1 className="text-5xl sm:text-6xl font-black tracking-tight leading-tight">
                  {data.title}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {data.description}
                </p>
              </div>

              {/* Ideal For */}
              <div className="flex items-start gap-2 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-muted-foreground mb-1">PERFECT FOR</div>
                  <div className="text-sm font-bold">{data.idealFor}</div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="gap-2 shadow-xl group"
                >
                  <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Pricing
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-4 text-xs pt-2">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium">No Setup Fee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="font-medium">Cancel Anytime</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span className="font-medium">48hr Setup</span>
                </div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-3xl overflow-hidden border-2 border-primary/20 shadow-2xl">
                <img
                  src={data.image}
                  alt={data.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute top-6 left-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
                    <BarChart3 className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Sparkles className="w-4 h-4 mr-2 inline" />
                What's Included
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black">
                Key <span className="text-primary">Features</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Everything you need to accelerate your growth
              </p>
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.features.map((feature, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-2xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:scale-110 transition-all">
                      <TrendingUp className="w-7 h-7 text-primary" />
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
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto space-y-12">

            {/* Header */}
            <div className="text-center space-y-4">
              <Badge variant="outline" className="px-4 py-2 text-sm">
                <Star className="w-4 h-4 mr-2 inline" />
                Flexible Pricing
              </Badge>
              <h2 className="text-4xl sm:text-5xl font-black">
                Choose Your <span className="text-primary">Plan</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Save more with longer commitments
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex justify-center">
              <div className="inline-flex gap-1 p-1 rounded-xl bg-muted border">
                {[
                  { key: "monthly", label: "Monthly" },
                  { key: "quarterly", label: "Quarterly", badge: data.pricing.savings.quarterly },
                  { key: "halfYearly", label: "Half Yearly", badge: data.pricing.savings.halfYearly },
                  { key: "annually", label: "Yearly", badge: data.pricing.savings.annually, popular: true }
                ].map((option) => (
                  <button
                    key={option.key}
                    onClick={() => setBillingCycle(option.key)}
                    className={`relative px-4 py-2 rounded-lg text-xs font-bold transition-all ${billingCycle === option.key
                      ? "bg-primary text-primary-foreground shadow"
                      : "hover:bg-background"
                      }`}
                  >
                    {option.label}
                    {option.badge && billingCycle !== option.key && (
                      <span className="absolute -top-1 -right-1 text-[9px] font-black bg-green-500 text-white px-1.5 py-0.5 rounded-full">
                        -{option.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Card */}
            <Card className="border-2 border-primary/20 shadow-xl">
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-2 gap-8 items-center">

                  {/* Price */}
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black">
                          ₹{getPricePerMonth(billingCycle).toLocaleString('en-IN')}
                        </span>
                        <div className="text-muted-foreground">
                          <div className="text-lg font-bold">/mo</div>
                          {billingCycle !== "monthly" && (
                            <div className="text-xs">
                              Billed {billingCycle === "quarterly" ? "quarterly" : billingCycle === "halfYearly" ? "half-yearly" : "yearly"}
                            </div>
                          )}
                        </div>
                      </div>

                      {billingCycle !== "monthly" && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                          <Sparkles className="w-3 h-3 text-green-600" />
                          <span className="text-green-600 font-semibold text-xs">
                            Save {data.pricing.savings[billingCycle]}
                          </span>
                        </div>
                      )}

                      {billingCycle !== "monthly" && (
                        <div className="text-sm text-muted-foreground">
                          Total: <span className="font-bold text-foreground">{data.pricing[billingCycle]}</span>
                        </div>
                      )}
                    </div>

                    <Button
                      size="lg"
                      onClick={() => setIsDemoModalOpen(true)}
                      className="w-full gap-2 shadow-lg"
                    >
                      <TrendingUp className="w-4 h-4" />
                      Start {data.title}
                      <ArrowRight className="w-4 h-4" />
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      No credit card • 48hr setup • Cancel anytime
                    </p>
                  </div>

                  {/* Included */}
                  <div className="space-y-4">
                    <h3 className="text-base font-bold">What's Included:</h3>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                      {data.included.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-start gap-2 text-sm"
                        >
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guarantee */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/5 border border-green-500/20">
                <Shield className="w-5 h-5 text-green-600" />
                <div className="text-left">
                  <div className="font-bold text-sm">30-Day Money-Back Guarantee</div>
                  <div className="text-xs text-muted-foreground">Full refund, no questions asked</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl font-black">
                Ready to <span className="text-primary">Grow</span>?
              </h2>
              <p className="text-lg text-muted-foreground">
                Join 1000+ businesses accelerating their growth with us
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                onClick={() => setIsDemoModalOpen(true)}
                className="gap-2 shadow-xl"
              >
                <Sparkles className="w-5 h-5" />
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
              >
                Talk to Sales
              </Button>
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
