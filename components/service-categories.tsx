"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Camera, UtensilsCrossed, Flower2, Palette, ChevronRight } from "lucide-react"

const categories = [
  {
    name: "Photography",
    packages: "3 Packages",
    icon: Camera,
    image: "/professional-camera-equipment.jpg",
    subcategories: [
      "Wedding Photography",
      "Pre-Wedding Shoot",
      "Candid Photography",
      "Drone Photography",
      "Traditional Photography",
    ],
  },
  {
    name: "Catering",
    packages: "4 Packages",
    icon: UtensilsCrossed,
    image: "/elegant-wedding-catering-food.jpg",
    subcategories: [
      "Indian Cuisine",
      "Continental Cuisine",
      "Chinese Cuisine",
      "Live Counters",
      "Dessert Bar",
      "Welcome Drinks",
    ],
  },
  {
    name: "Décor",
    packages: "3 Packages",
    icon: Flower2,
    image: "/wedding-flower-arch-decoration.jpg",
    subcategories: [
      "Stage Decoration",
      "Entrance Decoration",
      "Table Decoration",
      "Ceiling Draping",
      "Floral Arrangements",
      "Lighting",
    ],
  },
  {
    name: "Makeup",
    packages: "3 Packages",
    icon: Palette,
    image: "/makeup-brushes-and-cosmetics.jpg",
    subcategories: ["Bridal Makeup", "Groom Makeup", "Family Makeup", "HD Makeup", "Airbrush Makeup", "Hair Styling"],
  },
]

const filters = ["All", "Photography", "Catering", "Décor"]

export function ServiceCategories() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <Button
            key={filter}
            variant={filter === "All" ? "default" : "outline"}
            size="sm"
            className={filter === "All" ? "bg-primary text-primary-foreground" : ""}
          >
            {filter}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((category) => {
          const Icon = category.icon
          const isExpanded = expandedCategory === category.name

          return (
            <Card key={category.name} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="aspect-video bg-muted rounded-lg mb-3 overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.packages}</p>
                  </div>
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between text-sm font-medium"
                    onClick={() => setExpandedCategory(isExpanded ? null : category.name)}
                  >
                    <span>View Subcategories</span>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                  </Button>

                  {isExpanded && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                      {category.subcategories.map((subcategory) => (
                        <Link
                          key={subcategory}
                          href={`/packages?category=${encodeURIComponent(category.name)}&subcategory=${encodeURIComponent(subcategory)}`}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full text-xs justify-start h-auto py-2 px-3 bg-transparent"
                          >
                            {subcategory}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
