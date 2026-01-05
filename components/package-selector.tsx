"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Check } from "lucide-react"

interface Package {
  id: string
  name: string
  tier: string
  price: number
  features: string[]
  image: string
  category: string
  subcategory: string
}

const packages: Package[] = [
  // Photography packages
  {
    id: "silver-wedding-photo",
    name: "Silver Wedding Photography",
    tier: "Silver",
    price: 30000,
    features: ["Full Day Coverage", "Album Included"],
    image: "/professional-camera.png",
    category: "Photography",
    subcategory: "Wedding Photography",
  },
  {
    id: "gold-wedding-photo",
    name: "Gold Wedding Photography",
    tier: "Gold",
    price: 50000,
    features: ["Full Day Coverage", "Album Included", "Edited Videos"],
    image: "/wedding-photography-session.jpg",
    category: "Photography",
    subcategory: "Wedding Photography",
  },
  {
    id: "platinum-wedding-photo",
    name: "Platinum Wedding Photography",
    tier: "Platinum",
    price: 80000,
    features: ["Full Day Coverage", "Premium Album", "4K Videos", "Drone Shots"],
    image: "/bride-and-groom-photography.jpg",
    category: "Photography",
    subcategory: "Wedding Photography",
  },
  {
    id: "prewedding-basic",
    name: "Pre-Wedding Basic Package",
    tier: "Silver",
    price: 15000,
    features: ["2 Hour Session", "1 Location", "50 Edited Photos"],
    image: "/professional-camera.png",
    category: "Photography",
    subcategory: "Pre-Wedding Shoot",
  },
  {
    id: "candid-gold",
    name: "Candid Photography Gold",
    tier: "Gold",
    price: 45000,
    features: ["Full Event Coverage", "Natural Moments", "Album"],
    image: "/wedding-photography-session.jpg",
    category: "Photography",
    subcategory: "Candid Photography",
  },
  // Catering packages
  {
    id: "indian-silver",
    name: "Silver Indian Cuisine",
    tier: "Silver",
    price: 500,
    features: ["Per Plate", "5 Main Dishes", "3 Starters", "2 Desserts"],
    image: "/elegant-wedding-catering-food.jpg",
    category: "Catering",
    subcategory: "Indian Cuisine",
  },
  {
    id: "indian-gold",
    name: "Gold Indian Cuisine",
    tier: "Gold",
    price: 750,
    features: ["Per Plate", "8 Main Dishes", "5 Starters", "4 Desserts", "Welcome Drink"],
    image: "/elegant-wedding-catering-food.jpg",
    category: "Catering",
    subcategory: "Indian Cuisine",
  },
  {
    id: "continental-gold",
    name: "Continental Delights",
    tier: "Gold",
    price: 800,
    features: ["Per Plate", "6 Main Courses", "4 Appetizers", "Live Pasta Counter"],
    image: "/elegant-wedding-catering-food.jpg",
    category: "Catering",
    subcategory: "Continental Cuisine",
  },
  {
    id: "live-counters-platinum",
    name: "Premium Live Counters",
    tier: "Platinum",
    price: 1200,
    features: ["Per Plate", "5 Live Stations", "Chef Service", "Unlimited Servings"],
    image: "/elegant-wedding-catering-food.jpg",
    category: "Catering",
    subcategory: "Live Counters",
  },
  // Décor packages
  {
    id: "stage-silver",
    name: "Silver Stage Decoration",
    tier: "Silver",
    price: 25000,
    features: ["Floral Backdrop", "Stage Setup", "Lighting"],
    image: "/wedding-flower-arch-decoration.jpg",
    category: "Décor",
    subcategory: "Stage Decoration",
  },
  {
    id: "stage-gold",
    name: "Gold Stage Decoration",
    tier: "Gold",
    price: 45000,
    features: ["Premium Flowers", "Custom Backdrop", "LED Lighting", "Seating"],
    image: "/wedding-flower-arch-decoration.jpg",
    category: "Décor",
    subcategory: "Stage Decoration",
  },
  {
    id: "entrance-gold",
    name: "Grand Entrance Décor",
    tier: "Gold",
    price: 30000,
    features: ["Floral Arch", "Pathway Decoration", "Welcome Area"],
    image: "/wedding-flower-arch-decoration.jpg",
    category: "Décor",
    subcategory: "Entrance Decoration",
  },
  {
    id: "lighting-platinum",
    name: "Premium Lighting Package",
    tier: "Platinum",
    price: 50000,
    features: ["Full Venue Lighting", "LED Effects", "Uplighting", "Dance Floor Lights"],
    image: "/wedding-flower-arch-decoration.jpg",
    category: "Décor",
    subcategory: "Lighting",
  },
  // Makeup packages
  {
    id: "bridal-silver",
    name: "Silver Bridal Makeup",
    tier: "Silver",
    price: 15000,
    features: ["Bridal Makeup", "Hair Styling", "1 Touch Up"],
    image: "/makeup-brushes-and-cosmetics.jpg",
    category: "Makeup",
    subcategory: "Bridal Makeup",
  },
  {
    id: "bridal-gold",
    name: "Gold Bridal Makeup",
    tier: "Gold",
    price: 25000,
    features: ["HD Makeup", "Hair Styling", "Draping", "2 Touch Ups"],
    image: "/makeup-brushes-and-cosmetics.jpg",
    category: "Makeup",
    subcategory: "Bridal Makeup",
  },
  {
    id: "airbrush-platinum",
    name: "Platinum Airbrush Package",
    tier: "Platinum",
    price: 40000,
    features: ["Airbrush Makeup", "Premium Products", "Hair Styling", "Unlimited Touch Ups"],
    image: "/makeup-brushes-and-cosmetics.jpg",
    category: "Makeup",
    subcategory: "Airbrush Makeup",
  },
  {
    id: "family-makeup",
    name: "Family Makeup Package",
    tier: "Silver",
    price: 5000,
    features: ["Per Person", "Basic Makeup", "Hair Styling"],
    image: "/makeup-brushes-and-cosmetics.jpg",
    category: "Makeup",
    subcategory: "Family Makeup",
  },
]

const categorySubcategories: Record<string, string[]> = {
  Photography: [
    "Wedding Photography",
    "Pre-Wedding Shoot",
    "Candid Photography",
    "Drone Photography",
    "Traditional Photography",
  ],
  Catering: [
    "Indian Cuisine",
    "Continental Cuisine",
    "Chinese Cuisine",
    "Live Counters",
    "Dessert Bar",
    "Welcome Drinks",
  ],
  Décor: [
    "Stage Decoration",
    "Entrance Decoration",
    "Table Decoration",
    "Ceiling Draping",
    "Floral Arrangements",
    "Lighting",
  ],
  Makeup: ["Bridal Makeup", "Groom Makeup", "Family Makeup", "HD Makeup", "Airbrush Makeup", "Hair Styling"],
}

const mainFilters = ["All", "Photography", "Catering", "Décor", "Makeup"]

export function PackageSelector() {
  const searchParams = useSearchParams()
  const categoryFromUrl = searchParams.get("category")
  const subcategoryFromUrl = searchParams.get("subcategory")

  const [selectedCategory, setSelectedCategory] = useState<string>(categoryFromUrl || "All")
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>(subcategoryFromUrl || "All")
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [selectedPackages, setSelectedPackages] = useState<Set<string>>(new Set())

  useEffect(() => {
    if (categoryFromUrl) setSelectedCategory(categoryFromUrl)
    if (subcategoryFromUrl) setSelectedSubcategory(subcategoryFromUrl)
  }, [categoryFromUrl, subcategoryFromUrl])

  const availableSubcategories = selectedCategory !== "All" ? categorySubcategories[selectedCategory] || [] : []

  const filteredPackages = packages.filter((pkg) => {
    if (selectedCategory !== "All" && pkg.category !== selectedCategory) return false
    if (selectedSubcategory !== "All" && pkg.subcategory !== selectedSubcategory) return false
    return true
  })

  const updateQuantity = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }))
  }

  const togglePackage = (id: string) => {
    setSelectedPackages((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const hasSelections = selectedPackages.size > 0

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {mainFilters.map((filter) => (
          <Button
            key={filter}
            variant={filter === selectedCategory ? "default" : "outline"}
            size="sm"
            className={filter === selectedCategory ? "bg-primary text-primary-foreground" : ""}
            onClick={() => {
              setSelectedCategory(filter)
              setSelectedSubcategory("All")
            }}
          >
            {filter}
          </Button>
        ))}
      </div>

      {selectedCategory !== "All" && availableSubcategories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedSubcategory === "All" ? "default" : "outline"}
            size="sm"
            className={selectedSubcategory === "All" ? "bg-primary/10 text-primary border-primary" : ""}
            onClick={() => setSelectedSubcategory("All")}
          >
            All
          </Button>
          {availableSubcategories.map((subcategory) => (
            <Button
              key={subcategory}
              variant={selectedSubcategory === subcategory ? "default" : "outline"}
              size="sm"
              className={selectedSubcategory === subcategory ? "bg-primary/10 text-primary border-primary" : ""}
              onClick={() => setSelectedSubcategory(subcategory)}
            >
              {subcategory}
            </Button>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {filteredPackages.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No packages available for this selection. Check back soon!</p>
            </CardContent>
          </Card>
        ) : (
          filteredPackages.map((pkg) => (
            <Card key={pkg.id} className={selectedPackages.has(pkg.id) ? "border-primary" : ""}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{pkg.name}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {pkg.subcategory}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge variant="outline">{pkg.tier}</Badge>
                        <p className="text-sm text-muted-foreground">{pkg.features.join(", ")}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">₹ {pkg.price.toLocaleString("en-IN")}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium">Quantity:</span>
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(pkg.id, -1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center">{quantities[pkg.id] || 1}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(pkg.id, 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        size="sm"
                        className="ml-auto bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={() => togglePackage(pkg.id)}
                      >
                        {selectedPackages.has(pkg.id) ? (
                          <>
                            <Check className="w-4 h-4 mr-1" />
                            Added
                          </>
                        ) : (
                          "Add to Selection"
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {hasSelections && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t shadow-lg">
          <div className="max-w-5xl mx-auto">
            <Link href="/review">
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                Review Selection & Request Quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
