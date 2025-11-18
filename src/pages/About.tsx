import { Card, CardContent } from "@/components/ui/card";
import { Users, Target, Heart, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To connect people with their favorite food and support local restaurants through seamless technology.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "Quality, reliability, and customer satisfaction are at the heart of everything we do.",
    },
    {
      icon: Users,
      title: "Our Team",
      description: "A passionate group of food lovers and tech enthusiasts working to improve your dining experience.",
    },
    {
      icon: Award,
      title: "Our Achievement",
      description: "Trusted by thousands of customers and partnered with hundreds of restaurants across the city.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-primary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About FoodieFinder
            </h1>
            <p className="text-lg text-muted-foreground">
              We're on a mission to make food delivery simple, fast, and enjoyable for everyone. 
              Since our founding, we've been committed to connecting food lovers with their favorite restaurants.
            </p>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-12">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    FoodieFinder was born from a simple idea: food delivery should be easy, reliable, and accessible to everyone. 
                    What started as a small platform connecting a handful of restaurants has grown into a thriving community 
                    serving thousands of satisfied customers daily.
                  </p>
                  <p>
                    We believe that great food brings people together, and technology can make it easier to enjoy. 
                    That's why we've built a platform that not only delivers food but also supports local restaurants, 
                    creates opportunities for delivery partners, and brings joy to our customers.
                  </p>
                  <p>
                    Today, we're proud to partner with hundreds of restaurants, employ dedicated delivery professionals, 
                    and serve communities across multiple cities. But we're just getting started.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Values Grid */}
            <div className="grid gap-6 md:grid-cols-2 mb-12">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-2">
                            {value.title}
                          </h3>
                          <p className="text-muted-foreground">{value.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "500+", label: "Restaurants" },
                { number: "10K+", label: "Happy Customers" },
                { number: "50K+", label: "Orders Delivered" },
                { number: "4.8★", label: "Average Rating" },
              ].map((stat, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
