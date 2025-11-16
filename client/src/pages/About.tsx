import { Card } from "@/components/ui/card";
import { Target, Lightbulb, Users, Heart } from "lucide-react";
import founderImage from "@assets/generated_images/MorphFit_founder_portrait_4e49d393.png";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Innovation",
      description:
        "We believe in pushing boundaries and challenging the status quo to create products that truly make a difference.",
    },
    {
      icon: Lightbulb,
      title: "Smart Design",
      description:
        "Every detail is carefully considered to ensure our products are both beautiful and functional.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description:
        "Our customers' needs drive everything we do, from initial concept to final delivery.",
    },
    {
      icon: Heart,
      title: "Quality",
      description:
        "We never compromise on quality, using only premium materials and rigorous testing.",
    },
  ];

  const timeline = [
    {
      year: "2023",
      title: "The Idea",
      description:
        "Frustrated with limited apartment space, our founder envisioned a better solution for home fitness.",
    },
    {
      year: "2024",
      title: "Prototype Development",
      description:
        "After months of engineering and testing, the first functional MorphFit prototype was created.",
    },
    {
      year: "2025",
      title: "Pre-Orders Launch",
      description:
        "We're now accepting pre-orders and preparing for full-scale production.",
    },
    {
      year: "2026",
      title: "First Deliveries",
      description:
        "Scheduled to deliver the first MorphFit units to early adopters.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-card to-background">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-about-title">
            About MorphFit
          </h1>
          <p className="text-xl text-muted-foreground">
            We're on a mission to revolutionize home fitness by creating innovative solutions
            that fit modern lifestyles.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-story-title">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  MorphFit was born from a simple frustration: the choice between having
                  adequate storage space and maintaining a home fitness routine. In today's
                  urban living environments, space is a premium commodity.
                </p>
                <p>
                  Our founder spent countless hours researching, designing, and prototyping a
                  solution that would eliminate this compromise. The result is MorphFit—a
                  piece of furniture that serves dual purposes without sacrificing
                  functionality or aesthetics.
                </p>
                <p>
                  What started as a personal project has evolved into a mission to help people
                  worldwide achieve their fitness goals without the limitations of space
                  constraints.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={founderImage}
                alt="MorphFit founder"
                className="rounded-lg w-full h-auto"
                data-testid="img-founder"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-20 bg-card">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-values-title">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do at MorphFit
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 text-center hover-elevate transition-all"
                data-testid={`value-card-${index}`}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-timeline-title">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              From concept to reality, here's how MorphFit came to life
            </p>
          </div>

          <div className="space-y-8">
            {timeline.map((milestone, index) => (
              <div
                key={index}
                className="flex gap-6 items-start"
                data-testid={`timeline-${index}`}
              >
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="text-2xl font-bold text-primary">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-shrink-0 w-px bg-border h-full min-h-[80px] relative">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="text-mission-title">
            Our Mission
          </h2>
          <p className="text-xl md:text-2xl leading-relaxed opacity-90">
            To empower people to live healthier, more active lives by creating innovative
            space-saving fitness solutions that seamlessly integrate into modern homes.
          </p>
        </div>
      </section>
    </div>
  );
}
