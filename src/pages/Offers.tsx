import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Percent, Clock, Tag, Gift } from "lucide-react";

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: "50% Off First Order",
      description: "New users get 50% off on their first order. Maximum discount $10.",
      code: "WELCOME50",
      validUntil: "Dec 31, 2024",
      type: "New User",
      icon: Gift,
    },
    {
      id: 2,
      title: "Free Delivery",
      description: "Get free delivery on orders above $25. No minimum order required.",
      code: "FREEDEL",
      validUntil: "Dec 31, 2024",
      type: "Delivery",
      icon: Tag,
    },
    {
      id: 3,
      title: "Buy 1 Get 1 Free",
      description: "Order any burger and get another one free. Valid on selected restaurants.",
      code: "BOGO",
      validUntil: "Nov 30, 2024",
      type: "Special",
      icon: Percent,
    },
    {
      id: 4,
      title: "Weekend Special 30% Off",
      description: "Every Saturday and Sunday, get 30% off on orders above $30.",
      code: "WEEKEND30",
      validUntil: "Every Weekend",
      type: "Weekend",
      icon: Clock,
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Special Offers & Deals
            </h1>
            <p className="text-muted-foreground text-lg">
              Save more with our exclusive offers and promotions
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {offers.map((offer) => {
              const Icon = offer.icon;
              return (
                <Card key={offer.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-semibold text-foreground">
                            {offer.title}
                          </h3>
                          <Badge variant="secondary">{offer.type}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-4">
                          {offer.description}
                        </p>
                        <div className="bg-muted rounded-lg p-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              Promo Code
                            </span>
                            <code className="text-lg font-bold text-primary">
                              {offer.code}
                            </code>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            Valid until: {offer.validUntil}
                          </span>
                          <Button size="sm">Apply Now</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;
