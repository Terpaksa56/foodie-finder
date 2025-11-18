import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, CheckCircle, Lock, AlertTriangle, Truck, UserCheck } from "lucide-react";

const SafetyCenter = () => {
  const safetyMeasures = [
    {
      icon: Shield,
      title: "Contactless Delivery",
      description: "All deliveries can be made contactless. Your food is left at your doorstep with notification.",
    },
    {
      icon: UserCheck,
      title: "Verified Partners",
      description: "All restaurant and delivery partners undergo thorough background checks and verification.",
    },
    {
      icon: CheckCircle,
      title: "Food Safety Standards",
      description: "Partner restaurants follow strict hygiene and food safety protocols certified by health authorities.",
    },
    {
      icon: Lock,
      title: "Secure Payments",
      description: "All transactions are encrypted and secured. We never store your complete payment information.",
    },
    {
      icon: Truck,
      title: "Real-Time Tracking",
      description: "Track your delivery in real-time and share your location for added security.",
    },
    {
      icon: AlertTriangle,
      title: "24/7 Emergency Support",
      description: "Immediate assistance available for any safety concerns during order or delivery.",
    },
  ];

  const guidelines = [
    "Always verify the delivery partner's identity through the app before accepting your order",
    "Use contactless delivery options whenever possible",
    "Report any safety concerns immediately through the app",
    "Check food packaging seals before accepting delivery",
    "Keep your contact information up to date for emergency situations",
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Safety Center
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Your safety is our top priority. Learn about the measures we take to ensure safe and secure food delivery.
            </p>
          </div>

          {/* Safety Measures */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {safetyMeasures.map((measure, index) => {
              const Icon = measure.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{measure.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{measure.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Safety Guidelines */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Safety Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {guidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{guideline}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="bg-destructive/10 border-destructive/20">
            <CardContent className="p-8 text-center">
              <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Emergency Contact
              </h2>
              <p className="text-muted-foreground mb-4">
                If you experience any safety concerns, contact us immediately
              </p>
              <div className="text-2xl font-bold text-primary">
                1-800-FOODIE-911
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SafetyCenter;
