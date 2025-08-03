"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import Link from "next/link";

const NavCategoryLinks = () => {
    const [visibleCategories, setVisibleCategories] = useState([]);
    const [hiddenCategories, setHiddenCategories] = useState([]);
    const containerRef = useRef(null);

    const categories = [
        {
            id: 1,
            name: "Electronics",
            slug: "electronics"
        },
        {
            id: 2,
            name: "Fashion",
            slug: "fashion"
        },
        {
            id: 3,
            name: "Home & Garden",
            slug: "home-garden"
        },
        {
            id: 4,
            name: "Automotive",
            slug: "automotive"
        },
        {
            id: 5,
            name: "Baby & Kids",
            slug: "baby-kids"
        },
        {
            id: 6,
            name: "Health & Beauty",
            slug: "health-beauty"
        },
        {
            id: 7,
            name: "Sports",
            slug: "sports"
        },
        {
            id: 8,
            name: "Gifts & Crafts",
            slug: "gifts-crafts"
        },
        {
            id: 9,
            name: "Books",
            slug: "books"
        },
        {
            id: 10,
            name: "Office Supplies",
            slug: "office-supplies"
        },
    ];

    useEffect(() => {
        // Show different amounts based on screen size
        const maxVisible = window.innerWidth > 1200 ? 8 : window.innerWidth > 1024 ? 6 : window.innerWidth > 768 ? 4 : 2;
        setVisibleCategories(categories.slice(0, maxVisible));
        setHiddenCategories(categories.slice(maxVisible));
    }, []);

    return (
        <div ref={containerRef} className="flex items-center gap-1">
            {/* Visible Category Links */}
            {visibleCategories.map((category) => (
                <Link key={category.id} href={`/category/${category.slug}`}>
                    <Button 
                        variant="ghost" 
                        className="h-9 text-sm font-medium text-foreground hover:text-primary hover:bg-accent px-3"
                    >
                        {category.name}
                    </Button>
                </Link>
            ))}

            {/* More Dropdown for Hidden Categories */}
            {hiddenCategories.length > 0 && (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button 
                            variant="ghost" 
                            className="flex items-center gap-1 h-9 text-sm font-medium text-foreground hover:text-primary hover:bg-accent px-3"
                        >
                            <MoreHorizontal className="h-4 w-4" />
                            More
                        </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="w-48" align="end">
                        <DropdownMenuLabel className="font-semibold text-sm">More Categories</DropdownMenuLabel>
                        <DropdownMenuSeparator />

                        {hiddenCategories.map((category) => (
                            <DropdownMenuItem key={category.id} asChild>
                                <Link 
                                    href={`/category/${category.slug}`}
                                    className="cursor-pointer w-full"
                                >
                                    {category.name}
                                </Link>
                            </DropdownMenuItem>
                        ))}

                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link 
                                href="/categories" 
                                className="text-primary font-medium cursor-pointer w-full"
                            >
                                View All Categories
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )}
        </div>
    );
};

export default NavCategoryLinks;