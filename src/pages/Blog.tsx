import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "Top 10 Restaurants You Must Try This Month",
      excerpt: "Discover the hottest new restaurants that have joined our platform. From authentic Italian to exotic Asian fusion...",
      category: "Restaurant Guide",
      author: "Sarah Chen",
      date: "Nov 15, 2024",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    },
    {
      id: 2,
      title: "How to Save Money on Food Delivery",
      excerpt: "Smart tips and tricks to maximize your savings while enjoying delicious meals delivered to your door...",
      category: "Tips & Tricks",
      author: "Mike Johnson",
      date: "Nov 12, 2024",
      image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=800&q=80",
    },
    {
      id: 3,
      title: "Behind the Scenes: A Day in the Life of a Delivery Partner",
      excerpt: "Meet our amazing delivery partners and learn about their daily experiences bringing food to your doorstep...",
      category: "Stories",
      author: "Emma Davis",
      date: "Nov 10, 2024",
      image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800&q=80",
    },
    {
      id: 4,
      title: "Healthy Eating Made Easy: Nutritious Options on FoodieFinder",
      excerpt: "Eating healthy doesn't mean compromising on taste. Explore our curated selection of nutritious meals...",
      category: "Health & Wellness",
      author: "Dr. Alex Morgan",
      date: "Nov 8, 2024",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    },
    {
      id: 5,
      title: "New Feature Alert: Group Ordering Made Simple",
      excerpt: "Planning a party or team lunch? Our new group ordering feature makes it easier than ever to order for everyone...",
      category: "Product Updates",
      author: "Product Team",
      date: "Nov 5, 2024",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    },
    {
      id: 6,
      title: "Seasonal Favorites: Fall Edition",
      excerpt: "Cozy up with these autumn-inspired dishes perfect for the season. From pumpkin spice to hearty stews...",
      category: "Seasonal",
      author: "Chef Maria",
      date: "Nov 1, 2024",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Blog</h1>
            <p className="text-muted-foreground text-lg">
              Stories, tips, and updates from the FoodieFinder community
            </p>
          </div>

          {/* Featured Post */}
          <Card className="mb-12 overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-auto">
                <img
                  src={posts[0].image}
                  alt={posts[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <Badge className="w-fit mb-4">{posts[0].category}</Badge>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  {posts[0].title}
                </h2>
                <p className="text-muted-foreground mb-6">{posts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {posts[0].author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {posts[0].date}
                  </div>
                </div>
                <Button>
                  Read More <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>

          {/* Blog Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <Badge className="w-fit mb-2">{post.category}</Badge>
                  <h3 className="text-xl font-semibold text-foreground line-clamp-2">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full">
                    Read More <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
