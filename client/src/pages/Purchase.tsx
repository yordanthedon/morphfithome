import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import {
  insertPurchaseOrderSchema,
  type InsertPurchaseOrder,
  type ProductConfig,
  basePrice,
  extraPrices,
} from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Check } from "lucide-react";

export default function Purchase() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [location] = useLocation();

  // Parse URL query parameters for product configuration
  const getInitialConfig = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      resistanceBands: params.get("resistanceBands") === "true",
      yogaMatStorage: params.get("yogaMatStorage") === "true",
      mirrorUpgrade: params.get("mirrorUpgrade") === "true",
      ledLighting: params.get("ledLighting") === "true",
    };
  };

  const initialConfig = getInitialConfig();

  const form = useForm<InsertPurchaseOrder>({
    resolver: zodResolver(insertPurchaseOrderSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      customerPhone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      resistanceBands: initialConfig.resistanceBands,
      yogaMatStorage: initialConfig.yogaMatStorage,
      mirrorUpgrade: initialConfig.mirrorUpgrade,
      ledLighting: initialConfig.ledLighting,
      totalPrice: basePrice,
    },
  });

  // Watch all option fields to calculate total
  const formValues = form.watch();
  
  const calculateTotal = () => {
    let total = basePrice;
    if (formValues.resistanceBands) total += extraPrices.resistanceBands;
    if (formValues.yogaMatStorage) total += extraPrices.yogaMatStorage;
    if (formValues.mirrorUpgrade) total += extraPrices.mirrorUpgrade;
    if (formValues.ledLighting) total += extraPrices.ledLighting;
    return total;
  };

  const submitMutation = useMutation({
    mutationFn: async (data: InsertPurchaseOrder) => {
      return await apiRequest("POST", "/api/purchase", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Pre-order confirmed!",
        description: "Thank you for your order. We'll send you a confirmation email shortly.",
      });
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.error || "Failed to submit order. Please try again.";
      const validationDetails = error?.response?.data?.details?.errors;
      
      if (validationDetails && Array.isArray(validationDetails)) {
        const fieldErrors = validationDetails.map((err: any) => `${err.path.join('.')}: ${err.message}`).join(', ');
        toast({
          title: "Validation Error",
          description: fieldErrors,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      }
    },
  });

  const onSubmit = (data: InsertPurchaseOrder) => {
    // Set the correct total price before submitting
    const orderData = {
      ...data,
      totalPrice: calculateTotal(),
    };
    submitMutation.mutate(orderData);
  };

  const extras = [
    {
      id: "resistanceBands" as keyof ProductConfig,
      name: "Premium Resistance Bands Set",
      price: extraPrices.resistanceBands,
    },
    {
      id: "yogaMatStorage" as keyof ProductConfig,
      name: "Yoga Mat Storage",
      price: extraPrices.yogaMatStorage,
    },
    {
      id: "mirrorUpgrade" as keyof ProductConfig,
      name: "Full-Length Mirror Upgrade",
      price: extraPrices.mirrorUpgrade,
    },
    {
      id: "ledLighting" as keyof ProductConfig,
      name: "LED Lighting System",
      price: extraPrices.ledLighting,
    },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="max-w-2xl mx-auto p-12 text-center" data-testid="success-card">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-success-title">
            Pre-Order Confirmed!
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            Thank you for your pre-order. We've sent a confirmation email to{" "}
            <span className="font-medium text-foreground">
              {form.getValues("customerEmail")}
            </span>
          </p>
          <p className="text-muted-foreground mb-8">
            Your order number is <span className="font-mono font-medium text-foreground">#MF-{Date.now().toString().slice(-6)}</span>.
            We'll keep you updated on the production progress and estimated delivery date.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" onClick={() => window.location.href = "/"} data-testid="button-back-home">
              Back to Home
            </Button>
            <Button variant="outline" onClick={() => setIsSubmitted(false)} data-testid="button-new-order">
              Place Another Order
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6" data-testid="text-purchase-title">
              Pre-Order MorphFit
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Secure your MorphFit today and be among the first to experience the future of
              home fitness.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Order Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* Customer Information */}
                    <div>
                      <h2 className="text-2xl font-bold mb-6" data-testid="text-customer-info">
                        Customer Information
                      </h2>
                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="customerName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="John Doe"
                                  {...field}
                                  data-testid="input-customer-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid md:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="customerEmail"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="email"
                                    placeholder="john@example.com"
                                    {...field}
                                    data-testid="input-customer-email"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="customerPhone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone *</FormLabel>
                                <FormControl>
                                  <Input
                                    type="tel"
                                    placeholder="+1 (555) 123-4567"
                                    {...field}
                                    data-testid="input-customer-phone"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    {/* Delivery Address */}
                    <div>
                      <h2 className="text-2xl font-bold mb-6" data-testid="text-delivery-info">
                        Delivery Address
                      </h2>
                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Street Address *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="123 Main St, Apt 4B"
                                  {...field}
                                  data-testid="input-address"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="grid md:grid-cols-3 gap-4">
                          <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>City *</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="San Francisco"
                                    {...field}
                                    data-testid="input-city"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="state"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>State *</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="CA"
                                    {...field}
                                    data-testid="input-state"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="zipCode"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>ZIP Code *</FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="94102"
                                    {...field}
                                    data-testid="input-zipcode"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={submitMutation.isPending}
                      data-testid="button-submit-order"
                    >
                      {submitMutation.isPending ? "Processing..." : "Confirm Pre-Order"}
                    </Button>
                  </form>
                </Form>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                <h2 className="text-2xl font-bold mb-6" data-testid="text-order-summary">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span>MorphFit Base Unit</span>
                    <span className="font-medium">${basePrice.toLocaleString()}</span>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4 mb-6">
                  <h3 className="font-semibold">Add Extras</h3>
                  {extras.map((extra) => (
                    <div
                      key={extra.id}
                      className="flex items-start gap-3"
                      data-testid={`summary-extra-${extra.id}`}
                    >
                      <Checkbox
                        id={`summary-${extra.id}`}
                        checked={formValues[extra.id] || false}
                        onCheckedChange={(checked) =>
                          form.setValue(extra.id, checked as boolean)
                        }
                        data-testid={`checkbox-summary-${extra.id}`}
                      />
                      <div className="flex-1">
                        <label
                          htmlFor={`summary-${extra.id}`}
                          className="text-sm font-medium cursor-pointer"
                        >
                          {extra.name}
                        </label>
                        <p className="text-sm text-primary font-medium">
                          +${extra.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="flex justify-between text-lg font-bold mb-6">
                  <span>Total</span>
                  <span className="text-primary" data-testid="text-summary-total">
                    ${calculateTotal().toLocaleString()}
                  </span>
                </div>

                <div className="text-sm text-muted-foreground space-y-2">
                  <p>✓ Free professional installation</p>
                  <p>✓ 5-year comprehensive warranty</p>
                  <p>✓ 30-day money-back guarantee</p>
                  <p>✓ Early-bird pre-order pricing</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
