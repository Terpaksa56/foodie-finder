import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import MenuItemCard from "@/components/MenuItemCard";
import { restaurants } from "@/data/restaurants";

const Restaurant = () => {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Restaurant not found</h1>
          <Link to="/">
            <Button>Go back home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Restaurant Header */}
      <div className="relative h-64 lg:h-80 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm" className="mb-4 text-primary-foreground hover:text-primary">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>

          <div className="bg-card rounded-2xl shadow-xl p-6 border border-border">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2 text-foreground">{restaurant.name}</h1>
            <p className="text-muted-foreground mb-4">{restaurant.category}</p>
            
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-foreground">{restaurant.rating}</span>
                <span className="text-muted-foreground">(200+ reviews)</span>
              </div>
              
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span>2.5 km away</span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="pb-16">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Menu</h2>
          
          <div className="grid gap-4">
            {restaurant.menu.map((item) => (
              <MenuItemCard
                key={item.id}
                {...item}
                restaurantId={restaurant.id}
                restaurantName={restaurant.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Restaurant;
