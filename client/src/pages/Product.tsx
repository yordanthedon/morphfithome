import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { basePrice, extraPrices, type ProductConfig } from "@shared/schema";
import productFront from "@assets/generated_images/MorphFit_product_front_view_04aac31b.png";
import productSide from "@assets/generated_images/MorphFit_product_side_view_6e0fb00d.png";
import openImage from "@assets/generated_images/MorphFit_wardrobe_open_fitness_c7a4a8d5.png";

export default function Product() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [config, setConfig] = useState<ProductConfig>({
    resistanceBands: false,
    yogaMatStorage: false,
    mirrorUpgrade: false,
    ledLighting: false,
  });

  const images = [productFront, openImage, productSide];

  const calculateTotal = () => {
    let total = basePrice;
    if (config.resistanceBands) total += extraPrices.resistanceBands;
    if (config.yogaMatStorage) total += extraPrices.yogaMatStorage;
    if (config.mirrorUpgrade) total += extraPrices.mirrorUpgrade;
    if (config.ledLighting) total += extraPrices.ledLighting;
    return total;
  };

  const extras = [
    {
      id: "resistanceBands" as keyof ProductConfig,
      name: "Premium Resistance Bands Set",
      price: extraPrices.resistanceBands,
      description: "Professional-grade resistance bands with multiple resistance levels",
    },
    {
      id: "yogaMatStorage" as keyof ProductConfig,
      name: "Yoga Mat Storage",
      price: extraPrices.yogaMatStorage,
      description: "Dedicated compartment for yoga mat and foam roller",
    },
    {
      id: "mirrorUpgrade" as keyof ProductConfig,
      name: "Full-Length Mirror Upgrade",
      price: extraPrices.mirrorUpgrade,
      description: "Premium mirror panel for form checking during workouts",
    },
    {
      id: "ledLighting" as keyof ProductConfig,
      name: "LED Lighting System",
      price: extraPrices.ledLighting,
      description: "Customizable LED lighting with multiple color modes",
    },
  ];

  const specifications = [
    { label: "Dimensions (Closed)", value: '36"W x 24"D x 84"H' },
    { label: "Dimensions (Open)", value: '60"W x 24"D x 84"H' },
    { label: "Weight", value: "285 lbs" },
    { label: "Weight Capacity", value: "500 lbs" },
    { label: "Material", value: "Aerospace-grade aluminum & steel" },
    { label: "Finish", value: "Premium powder-coated" },
    { label: "Assembly", value: "Professional installation included" },
    { label: "Warranty", value: "5 years comprehensive" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Product Hero */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-card">
                <img
                  src={images[selectedImage]}
                  alt="MorphFit product"
                  className="w-full h-full object-cover"
                  data-testid="img-product-main"
                />
              </div>
              <div className="flex gap-4">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-1 aspect-square rounded-md overflow-hidden border-2 transition-all hover-elevate ${
                      selectedImage === index
                        ? "border-primary"
                        : "border-border"
                    }`}
                    data-testid={`button-thumbnail-${index}`}
                  >
                    <img
                      src={img}
                      alt={`Product view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <Badge className="mb-4" data-testid="badge-status">Pre-Order</Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-product-title">
                  MorphFit Home Fitness System
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  The revolutionary wardrobe that transforms into a complete home gym.
                  Save space without compromising your fitness goals.
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold" data-testid="text-base-price">
                    ${basePrice.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">base price</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">What's Included:</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Complete wardrobe-to-gym transformation mechanism</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Pull-up bar with multiple grip positions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Foldable workout bench</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Storage compartments for fitness accessories</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span>Professional installation and setup</span>
                  </li>
                </ul>
              </div>

              <Link 
                href={`/purchase?resistanceBands=${config.resistanceBands}&yogaMatStorage=${config.yogaMatStorage}&mirrorUpgrade=${config.mirrorUpgrade}&ledLighting=${config.ledLighting}`}
              >
                <Button size="lg" className="w-full" data-testid="button-product-preorder">
                  Pre-Order Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Configurator */}
      <section className="py-12 md:py-16 bg-card">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-configurator-title">
              Customize Your MorphFit
            </h2>
            <p className="text-lg text-muted-foreground">
              Add premium extras to enhance your home fitness experience
            </p>
          </div>

          <Card className="p-6 md:p-8 space-y-6">
            {extras.map((extra) => (
              <div
                key={extra.id}
                className="flex items-start gap-4 p-4 rounded-lg hover-elevate transition-all"
                data-testid={`extra-${extra.id}`}
              >
                <Checkbox
                  id={extra.id}
                  checked={config[extra.id]}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, [extra.id]: checked })
                  }
                  data-testid={`checkbox-${extra.id}`}
                />
                <div className="flex-1">
                  <label
                    htmlFor={extra.id}
                    className="font-semibold text-lg cursor-pointer block mb-1"
                  >
                    {extra.name}
                  </label>
                  <p className="text-sm text-muted-foreground mb-2">
                    {extra.description}
                  </p>
                  <span className="text-primary font-semibold">
                    +${extra.price}
                  </span>
                </div>
              </div>
            ))}

            <div className="border-t border-border pt-6 mt-6">
              <div className="flex justify-between items-center mb-6">
                <span className="text-2xl font-bold">Total Price:</span>
                <span className="text-3xl font-bold text-primary" data-testid="text-total-price">
                  ${calculateTotal().toLocaleString()}
                </span>
              </div>
              <Link 
                href={`/purchase?resistanceBands=${config.resistanceBands}&yogaMatStorage=${config.yogaMatStorage}&mirrorUpgrade=${config.mirrorUpgrade}&ledLighting=${config.ledLighting}`}
              >
                <Button size="lg" className="w-full" data-testid="button-configurator-purchase">
                  Continue to Purchase
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center" data-testid="text-specs-title">
            Technical Specifications
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {specifications.map((spec, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-4 rounded-lg bg-card"
                data-testid={`spec-${index}`}
              >
                <span className="font-medium">{spec.label}</span>
                <span className="text-muted-foreground">{spec.value}</span>
              </div>
            ))}
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="materials" data-testid="accordion-materials">
              <AccordionTrigger className="text-lg font-semibold">
                Materials & Construction
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  MorphFit is engineered using aerospace-grade aluminum alloy for the frame,
                  providing exceptional strength while keeping the overall weight manageable.
                  All load-bearing components are reinforced with high-grade steel.
                </p>
                <p>
                  The exterior finish uses premium powder coating for durability and easy
                  maintenance. Internal mechanisms feature sealed bearings for smooth,
                  quiet operation over years of use.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="installation" data-testid="accordion-installation">
              <AccordionTrigger className="text-lg font-semibold">
                Installation & Setup
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  Professional installation is included with every MorphFit purchase. Our
                  certified technicians will deliver, assemble, and test your unit to ensure
                  perfect operation.
                </p>
                <p>
                  Installation typically takes 2-3 hours. We'll work with you to schedule a
                  convenient time and ensure your space is properly prepared.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="warranty" data-testid="accordion-warranty">
              <AccordionTrigger className="text-lg font-semibold">
                Warranty & Support
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>
                  Every MorphFit comes with a comprehensive 5-year warranty covering all
                  structural components, mechanisms, and moving parts. Electronics and
                  accessories are covered for 2 years.
                </p>
                <p>
                  Our customer support team is available 7 days a week to assist with any
                  questions or concerns. Extended warranty options are available at checkout.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </div>
  );
}
