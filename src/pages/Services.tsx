import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Clock, Shield, Headphones, Utensils, MapPin } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your food delivered hot and fresh within 30-45 minutes. Real-time tracking available for all orders.",
    },
    {
      icon: Clock,
      title: "24/7 Service",
      description: "Order anytime, anywhere. Our platform is always available for your convenience with round-the-clock support.",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your safety is our priority. All our delivery partners follow strict hygiene protocols and contactless delivery.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Dedicated customer support team ready to help you with any questions or concerns about your order.",
    },
    {
      icon: Utensils,
      title: "Wide Restaurant Selection",
      description: "Choose from hundreds of restaurants offering diverse cuisines. From local favorites to international chains.",
    },
    {
      icon: MapPin,
      title: "Multiple Locations",
      description: "We deliver to multiple cities and neighborhoods. Check if we serve your area and start ordering today.",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Our Services
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Delivering happiness, one meal at a time. Discover what makes FoodieFinder the best choice for food delivery.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardHeader>
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Why Choose FoodieFinder?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're committed to providing the best food delivery experience. With our easy-to-use platform, 
                reliable service, and extensive restaurant network, your perfect meal is just a few clicks away.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Services;
