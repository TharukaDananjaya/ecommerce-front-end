"use client"

import { useState } from "react"
import { Button } from "../ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "../ui/dropdown-menu"
import { Menu, ChevronRight, Smartphone, Laptop, Headphones, Watch, Camera, Gamepad2, Shirt, Home, Car, Baby, Heart, Gift } from "lucide-react"

const NavCategory = () => {
  const categories = [
    {
      id: 1,
      name: "Electronics",
      icon: <Smartphone className="h-4 w-4" />,
      subcategories: [
        { name: "Mobile Phones", items: ["Smartphones", "Feature Phones", "Phone Accessories"] },
        { name: "Computers", items: ["Laptops", "Desktops", "Tablets", "Accessories"] },
        { name: "Audio", items: ["Headphones", "Speakers", "Earbuds"] },
        { name: "Wearables", items: ["Smart Watches", "Fitness Trackers", "VR Headsets"] }
      ]
    },
    {
      id: 2,
      name: "Fashion & Apparel",
      icon: <Shirt className="h-4 w-4" />,
      subcategories: [
        { name: "Men's Clothing", items: ["Shirts", "Pants", "Jackets", "Shoes"] },
        { name: "Women's Clothing", items: ["Dresses", "Tops", "Skirts", "Shoes"] },
        { name: "Accessories", items: ["Bags", "Jewelry", "Watches", "Sunglasses"] }
      ]
    },
    {
      id: 3,
      name: "Home & Garden",
      icon: <Home className="h-4 w-4" />,
      subcategories: [
        { name: "Furniture", items: ["Sofas", "Tables", "Chairs", "Storage"] },
        { name: "Kitchen", items: ["Appliances", "Cookware", "Utensils"] },
        { name: "Garden", items: ["Tools", "Plants", "Outdoor Furniture"] }
      ]
    },
    {
      id: 4,
      name: "Automotive",
      icon: <Car className="h-4 w-4" />,
      subcategories: [
        { name: "Car Electronics", items: ["GPS", "Dash Cams", "Audio Systems"] },
        { name: "Car Parts", items: ["Engine Parts", "Brake Parts", "Filters"] }
      ]
    },
    {
      id: 5,
      name: "Baby & Kids",
      icon: <Baby className="h-4 w-4" />,
      subcategories: [
        { name: "Baby Care", items: ["Diapers", "Feeding", "Bath & Skincare"] },
        { name: "Toys", items: ["Educational Toys", "Action Figures", "Dolls"] }
      ]
    },
    {
      id: 6,
      name: "Health & Beauty",
      icon: <Heart className="h-4 w-4" />,
      subcategories: [
        { name: "Skincare", items: ["Face Care", "Body Care", "Sun Care"] },
        { name: "Makeup", items: ["Foundation", "Lipstick", "Eye Makeup"] }
      ]
    },
    {
      id: 7,
      name: "Sports & Entertainment",
      icon: <Gamepad2 className="h-4 w-4" />,
      subcategories: [
        { name: "Sports Equipment", items: ["Fitness", "Outdoor Sports", "Team Sports"] },
        { name: "Gaming", items: ["Video Games", "Gaming Accessories", "Consoles"] }
      ]
    },
    {
      id: 8,
      name: "Gifts & Crafts",
      icon: <Gift className="h-4 w-4" />,
      subcategories: [
        { name: "Gifts", items: ["For Him", "For Her", "For Kids"] },
        { name: "Arts & Crafts", items: ["Drawing", "Painting", "DIY Kits"] }
      ]
    }
  ]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2 h-10 text-foreground min-w-76">
          <Menu className="h-4 w-4" />
          <span className="hidden sm:inline text-md">All Categories</span>
          <ChevronRight className="h-3 w-3 transition-transform data-[state=open]:rotate-90" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="w-76 max-h-96 overflow-y-auto" align="start">
        <DropdownMenuLabel className="font-semibold text-sm">Shop by Category</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        {categories.map((category) => (
          <DropdownMenuSub key={category.id}>
            <DropdownMenuSubTrigger className="flex items-center gap-3 cursor-pointer">
              {category.icon}
              <span>{category.name}</span>
            </DropdownMenuSubTrigger>
            
            <DropdownMenuSubContent className="w-72 max-h-80 overflow-y-auto">
              {category.subcategories.map((subcategory, index) => (
                <div key={index} className="p-2">
                  <DropdownMenuLabel className="text-xs font-semibold text-primary uppercase tracking-wide">
                    {subcategory.name}
                  </DropdownMenuLabel>
                  {subcategory.items.map((item, itemIndex) => (
                    <DropdownMenuItem key={itemIndex} className="text-sm cursor-pointer hover:bg-accent">
                      {item}
                    </DropdownMenuItem>
                  ))}
                  {index < category.subcategories.length - 1 && <DropdownMenuSeparator className="my-1" />}
                </div>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        ))}
        
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-primary font-medium cursor-pointer">
          View All Categories
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NavCategory