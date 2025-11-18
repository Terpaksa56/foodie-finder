import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";

const HelpCenter = () => {
  const faqs = [
    {
      question: "How do I place an order?",
      answer: "Browse restaurants, select items, add them to cart, and proceed to checkout. Fill in your delivery details and complete the payment.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept credit/debit cards, digital wallets, and cash on delivery (where available).",
    },
    {
      question: "How long does delivery take?",
      answer: "Typical delivery time is 30-45 minutes, depending on restaurant preparation time and your location.",
    },
    {
      question: "Can I track my order?",
      answer: "Yes! Once your order is confirmed, you can track it in real-time from the order confirmation page.",
    },
    {
      question: "What if my order is incorrect?",
      answer: "Contact our customer support immediately through the app or website. We'll resolve the issue promptly.",
    },
    {
      question: "How do I cancel an order?",
      answer: "Orders can be cancelled within 2 minutes of placement. After that, please contact customer support.",
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, refunds are available for cancelled orders or if there's an issue with your order. Processing takes 5-7 business days.",
    },
    {
      question: "Is there a minimum order amount?",
      answer: "Minimum order amounts vary by restaurant. Check each restaurant's details before ordering.",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Help Center</h1>
            <p className="text-muted-foreground text-lg mb-8">
              Find answers to common questions and get support
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for help..."
                className="pl-10"
              />
            </div>
          </div>

          {/* FAQ Section */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-8 text-center">
              <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Still need help?
              </h2>
              <p className="text-muted-foreground mb-6">
                Our support team is available 24/7 to assist you
              </p>
              <Button size="lg">Contact Support</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;
