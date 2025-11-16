import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Home as HomeIcon,
  Dumbbell,
  Maximize2,
  Clock,
  Shield,
  Zap,
  ChevronDown,
} from "lucide-react";
import heroImage from "@assets/generated_images/MorphFit_wardrobe_closed_state_17e00499.png";
import openImage from "@assets/generated_images/MorphFit_wardrobe_open_fitness_c7a4a8d5.png";
import lifestyleImage from "@assets/generated_images/MorphFit_in-use_lifestyle_shot_ef3b8620.png";

export default function Home() {
  const features = [
    {
      icon: Maximize2,
      title: "Space-Saving Design",
      description:
        "Transform a standard wardrobe footprint into a complete home gym. Perfect for apartments and modern living.",
    },
    {
      icon: Dumbbell,
      title: "Complete Fitness Solution",
      description:
        "Everything you need for strength training, cardio, and flexibility work in one elegant package.",
    },
    {
      icon: Clock,
      title: "Ready in Seconds",
      description:
        "Seamlessly transition from storage to workout mode in under 30 seconds. No assembly required.",
    },
    {
      icon: Shield,
      title: "Premium Build Quality",
      description:
        "Engineered with aerospace-grade materials for durability and stability during intense workouts.",
    },
    {
      icon: Zap,
      title: "Smart Integration",
      description:
        "Optional LED lighting and mirror upgrades create the perfect workout environment.",
    },
    {
      icon: HomeIcon,
      title: "Beautiful Design",
      description:
        "Sleek, minimalist aesthetic that complements any interior design style when closed.",
    },
  ];

  const stats = [
    { value: "75%", label: "Space Saved" },
    { value: "100+", label: "Workouts Supported" },
    { value: "500lbs", label: "Weight Capacity" },
    { value: "30s", label: "Setup Time" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
            Transform Your Space,
            <br />
            Transform Your Body
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            The revolutionary wardrobe that becomes a complete home fitness system.
            Premium design meets innovative functionality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/purchase">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6"
                data-testid="button-hero-preorder"
              >
                Pre-Order Now
              </Button>
            </Link>
            <Link href="/product">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 text-lg px-8 py-6"
                data-testid="button-hero-learn"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-features-title">
              Why MorphFit?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Innovative design meets practical functionality. Experience the future of home
              fitness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 hover-elevate transition-all"
                data-testid={`feature-card-${index}`}
              >
                <feature.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Demo */}
      <section className="py-20 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4" data-testid="text-transformation-title">
              The Transformation
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how MorphFit seamlessly transitions from elegant furniture to powerful fitness
              equipment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <img
                src={heroImage}
                alt="MorphFit in wardrobe mode"
                className="rounded-lg w-full h-auto"
                data-testid="img-transformation-closed"
              />
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Wardrobe Mode</h3>
                <p className="text-muted-foreground">
                  Sleek and elegant, fits perfectly in any room
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <img
                src={openImage}
                alt="MorphFit in fitness mode"
                className="rounded-lg w-full h-auto"
                data-testid="img-transformation-open"
              />
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-2">Fitness Mode</h3>
                <p className="text-muted-foreground">
                  Complete workout station ready in seconds
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Section */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-lifestyle-title">
                Designed for Modern Living
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                MorphFit was created for people who refuse to compromise. You deserve both a
                beautiful home and an effective fitness routine.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Our patent-pending transformation mechanism allows you to go from storing clothes
                to crushing workouts without sacrificing floor space or aesthetic appeal.
              </p>
              <Link href="/about">
                <Button variant="outline" size="lg" data-testid="button-lifestyle-about">
                  Our Story
                </Button>
              </Link>
            </div>
            <div>
              <img
                src={lifestyleImage}
                alt="MorphFit lifestyle"
                className="rounded-lg w-full h-auto"
                data-testid="img-lifestyle"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6" data-testid="text-cta-title">
            Be Among the First
          </h2>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            MorphFit is currently in development. Pre-order now to secure early-bird pricing and be
            the first to experience the future of home fitness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/purchase">
              <Button
                size="lg"
                variant="outline"
                className="bg-white text-primary hover:bg-white/90 border-white text-lg px-8 py-6"
                data-testid="button-cta-preorder"
              >
                Pre-Order Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 text-lg px-8 py-6"
                data-testid="button-cta-contact"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
