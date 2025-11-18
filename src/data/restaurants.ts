import dishSalmon from "@/assets/dish-salmon.jpg";
import dishBurger from "@/assets/dish-burger.jpg";
import dishSushi from "@/assets/dish-sushi.jpg";
import dishPasta from "@/assets/dish-pasta.jpg";

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  category: string;
  featured?: boolean;
  menu: MenuItem[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Ocean's Delight",
    image: dishSalmon,
    rating: 4.8,
    deliveryTime: "25-35 min",
    category: "Seafood, Healthy",
    featured: true,
    menu: [
      {
        id: "1-1",
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon with seasonal vegetables and lemon butter sauce",
        price: 24.99,
        image: dishSalmon,
      },
      {
        id: "1-2",
        name: "Tuna Poke Bowl",
        description: "Fresh tuna with avocado, edamame, and sesame dressing",
        price: 18.99,
        image: dishSalmon,
      },
      {
        id: "1-3",
        name: "Seafood Pasta",
        description: "Linguine with shrimp, mussels, and clams in white wine sauce",
        price: 22.99,
        image: dishPasta,
      },
      {
        id: "1-4",
        name: "Fish Tacos",
        description: "Crispy fish tacos with cabbage slaw and chipotle mayo",
        price: 16.99,
        image: dishSalmon,
      },
    ],
  },
  {
    id: "2",
    name: "Burger Heaven",
    image: dishBurger,
    rating: 4.6,
    deliveryTime: "20-30 min",
    category: "American, Burgers",
    featured: true,
    menu: [
      {
        id: "2-1",
        name: "Classic Cheeseburger",
        description: "Angus beef patty with cheddar, lettuce, tomato, and special sauce",
        price: 14.99,
        image: dishBurger,
      },
      {
        id: "2-2",
        name: "BBQ Bacon Burger",
        description: "Double patty with crispy bacon, BBQ sauce, and onion rings",
        price: 17.99,
        image: dishBurger,
      },
      {
        id: "2-3",
        name: "Veggie Burger",
        description: "House-made veggie patty with avocado and sprouts",
        price: 13.99,
        image: dishBurger,
      },
      {
        id: "2-4",
        name: "Loaded Fries",
        description: "Crispy fries topped with cheese, bacon, and ranch",
        price: 8.99,
        image: dishBurger,
      },
    ],
  },
  {
    id: "3",
    name: "Sushi Master",
    image: dishSushi,
    rating: 4.9,
    deliveryTime: "30-40 min",
    category: "Japanese, Sushi",
    featured: false,
    menu: [
      {
        id: "3-1",
        name: "Sushi Platter",
        description: "Assorted fresh sushi with wasabi and ginger",
        price: 32.99,
        image: dishSushi,
      },
      {
        id: "3-2",
        name: "Dragon Roll",
        description: "Eel and cucumber topped with avocado and eel sauce",
        price: 16.99,
        image: dishSushi,
      },
      {
        id: "3-3",
        name: "Rainbow Roll",
        description: "California roll topped with assorted fresh fish",
        price: 18.99,
        image: dishSushi,
      },
      {
        id: "3-4",
        name: "Salmon Sashimi",
        description: "Fresh Norwegian salmon sliced thin",
        price: 21.99,
        image: dishSushi,
      },
    ],
  },
  {
    id: "4",
    name: "Pasta Paradise",
    image: dishPasta,
    rating: 4.7,
    deliveryTime: "25-35 min",
    category: "Italian, Pasta",
    featured: false,
    menu: [
      {
        id: "4-1",
        name: "Spaghetti Carbonara",
        description: "Classic Roman pasta with eggs, cheese, and pancetta",
        price: 16.99,
        image: dishPasta,
      },
      {
        id: "4-2",
        name: "Penne Arrabiata",
        description: "Spicy tomato sauce with garlic and red chili",
        price: 14.99,
        image: dishPasta,
      },
      {
        id: "4-3",
        name: "Fettuccine Alfredo",
        description: "Creamy parmesan sauce with grilled chicken",
        price: 18.99,
        image: dishPasta,
      },
      {
        id: "4-4",
        name: "Lasagna Bolognese",
        description: "Layered pasta with meat sauce and béchamel",
        price: 19.99,
        image: dishPasta,
      },
    ],
  },
];
