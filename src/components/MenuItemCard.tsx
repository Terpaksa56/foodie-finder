import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/contexts/CartContext";

interface MenuItemCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurantId: string;
  restaurantName: string;
}

const MenuItemCard = ({
  id,
  name,
  description,
  price,
  image,
  restaurantId,
  restaurantName,
}: MenuItemCardProps) => {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      price,
      image,
      restaurantId,
      restaurantName,
    });
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group border-border">
      <CardContent className="p-0">
        <div className="flex flex-col sm:flex-row gap-4 p-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
              {description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-primary">${price.toFixed(2)}</span>
              <Button
                onClick={handleAddToCart}
                size="sm"
                className="bg-primary hover:bg-accent text-primary-foreground"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
          <div className="w-full sm:w-32 aspect-square rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MenuItemCard;
