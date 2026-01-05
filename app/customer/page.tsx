"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Search, ShoppingCart } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

function CustomerContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>("all")
  const [cart, setCart] = useState<any[]>([])

  const categories = [
    {
      id: "photography",
      name: "Photography",
      image: "/professional-wedding-camera.jpg",
      packages: "4 Packages",
      subcategories: ["Classic Shoot", "Cinematic Shoot", "Candid Photography", "Pre-Wedding Shoot"],
      billingType: "BWG In-house",
    },
    {
      id: "decor",
      name: "Decor",
      image: "/wedding-stage-decoration.jpg",
      packages: "5 Packages",
      subcategories: ["Stage Decoration", "Entrance Decor", "Floral Arrangements", "Lighting", "Backdrop"],
      billingType: "Vendor (15% markup)",
    },
    {
      id: "makeup",
      name: "Makeup",
      image: "/makeup-brushes-artist.jpg",
      packages: "6 Packages",
      subcategories: ["Bridal Makeup", "Airbrush Makeup", "HD Makeup", "Family Makeup", "Groom Makeup"],
      billingType: "Mixed",
    },
    {
      id: "catering",
      name: "Catering",
      image: "/wedding-food-catering-buffet.jpg",
      packages: "8 Packages",
      subcategories: ["Indian Cuisine", "Continental", "Chinese", "Live Counters", "Desserts", "Beverages"],
      billingType: "Vendor (Revenue Share)",
    },
    {
      id: "return-gifts",
      name: "Return Gifts",
      image: "/wedding-return-gifts.jpg",
      packages: "12 Packages",
      subcategories: ["Traditional", "Modern", "Eco-Friendly", "Personalized", "Luxury", "Budget-Friendly"],
      billingType: "BWG In-house",
    },
    {
      id: "entertainment",
      name: "Entertainment",
      image: "/wedding-entertainment.jpg",
      packages: "7 Packages",
      subcategories: ["Live Band", "DJ", "Dancers", "Magician", "Celebrity Performer", "Traditional Artists"],
      billingType: "Artist (10-15% Revenue Share)",
    },
    {
      id: "mobility",
      name: "Mobility Services",
      image: "/wedding-car-transportation.jpg",
      packages: "5 Packages",
      subcategories: ["Luxury Cars", "Vintage Cars", "Guest Transportation", "Valet Services", "Airport Transfers"],
      billingType: "Vendor (15% Revenue Share)",
    },
    {
      id: "special-events",
      name: "Special Events",
      image: "/mehendi-ceremony.jpg",
      packages: "4 Packages",
      subcategories: ["Mehendi", "Sangeet", "Haldi", "Complete Package"],
      billingType: "BWG In-house",
    },
    {
      id: "invitations",
      name: "Invitations & Digital",
      image: "/wedding-invitations.jpg",
      packages: "9 Packages",
      subcategories: ["Digital Journey", "Printed Invitations", "Video Invitations", "E-Invites", "Hampers"],
      billingType: "Mixed",
    },
    {
      id: "full-planning",
      name: "Full Wedding Planning",
      image: "/wedding-planning-service.jpg",
      packages: "3 Packages",
      subcategories: ["Basic Planning", "Premium Planning", "Luxury Planning"],
      billingType: "BWG In-house",
    },
  ]

  const allPackages = {
    photography: [
      {
        id: "classic",
        name: "Classic Shoot",
        price: 15000,
        displayPrice: "₹15,000",
        subcategory: "Classic Shoot",
        description: "Traditional wedding photography with classic poses. 300+ edited photos, 1 album.",
        image: "/classic-wedding-photography.jpg",
        unit: "package",
      },
      {
        id: "cinematic",
        name: "Cinematic Shoot",
        price: 55000,
        displayPrice: "₹55,000",
        subcategory: "Cinematic Shoot",
        description: "Film-style storytelling with dramatic angles. 2 videographers, 500+ photos, 4K video.",
        image: "/cinematic-wedding-video.jpg",
        unit: "package",
      },
      {
        id: "candid",
        name: "Candid Photography Package",
        price: 35000,
        displayPrice: "₹35,000",
        subcategory: "Candid Photography",
        description: "Authentic moments captured naturally. 400+ candid shots, teaser video included.",
        image: "/traditional-indian-wedding.jpg",
        unit: "package",
      },
      {
        id: "premium",
        name: "Premium Shoot",
        price: 90000,
        displayPrice: "₹90,000",
        subcategory: "Pre-Wedding Shoot",
        description: "Complete coverage with pre-wedding shoot at 2 locations. 3 photographers, album, video.",
        image: "/luxury-wedding-photography.jpg",
        unit: "package",
      },
    ],
    decor: [
      {
        id: "stage-classic",
        name: "Classic Stage Decor",
        price: 45000,
        displayPrice: "₹45,000",
        subcategory: "Stage Decoration",
        description: "Traditional stage setup with floral arrangements and elegant backdrop.",
        image: "/classic-stage-decor.jpg",
        unit: "package",
      },
      {
        id: "stage-premium",
        name: "Premium Stage Design",
        price: 120000,
        displayPrice: "₹1,20,000",
        subcategory: "Stage Decoration",
        description: "Grand stage with crystal arrangements, LED screens, and designer seating.",
        image: "/premium-stage-decor.jpg",
        unit: "package",
      },
      {
        id: "entrance",
        name: "Grand Entrance Decor",
        price: 35000,
        displayPrice: "₹35,000",
        subcategory: "Entrance Decor",
        description: "Welcoming entrance with floral arches, pathway lighting, and reception desk.",
        image: "/entrance-decoration.jpg",
        unit: "package",
      },
      {
        id: "floral",
        name: "Floral Paradise Package",
        price: 80000,
        displayPrice: "₹80,000",
        subcategory: "Floral Arrangements",
        description: "Complete venue transformation with fresh flower installations and centerpieces.",
        image: "/floral-arrangements.jpg",
        unit: "package",
      },
      {
        id: "lighting",
        name: "Premium Lighting Setup",
        price: 60000,
        displayPrice: "₹60,000",
        subcategory: "Lighting",
        description: "Professional lighting with uplights, spotlights, fairy lights, and LEDs.",
        image: "/wedding-lighting.jpg",
        unit: "package",
      },
    ],
    makeup: [
      {
        id: "bridal-basic",
        name: "Bridal Makeup Basic",
        price: 18000,
        displayPrice: "₹18,000",
        subcategory: "Bridal Makeup",
        description: "Complete bridal makeup with hair styling, draping, and touch-ups.",
        image: "/bridal-makeup-traditional.jpg",
        unit: "package",
      },
      {
        id: "airbrush",
        name: "Airbrush Bridal Package",
        price: 35000,
        displayPrice: "₹35,000",
        subcategory: "Airbrush Makeup",
        description: "Flawless airbrush makeup with HD finish, hair styling, and pre-bridal grooming.",
        image: "/airbrush-makeup.jpg",
        unit: "package",
      },
      {
        id: "hd-premium",
        name: "HD Premium Bridal",
        price: 50000,
        displayPrice: "₹50,000",
        subcategory: "HD Makeup",
        description: "Complete makeover with HD makeup, professional hair styling, family makeup.",
        image: "/hd-bridal-makeup.jpg",
        unit: "package",
      },
      {
        id: "family-makeup",
        name: "Family Makeup Package",
        price: 8000,
        displayPrice: "₹8,000",
        subcategory: "Family Makeup",
        description: "Makeup services for family members. Price per person.",
        image: "/family-makeup.jpg",
        unit: "per person",
      },
      {
        id: "groom",
        name: "Groom Grooming Package",
        price: 12000,
        displayPrice: "₹12,000",
        subcategory: "Groom Makeup",
        description: "Complete groom grooming with hair styling, facial, and makeup.",
        image: "/groom-grooming.jpg",
        unit: "package",
      },
      {
        id: "brand-salon",
        name: "Premium Salon Package",
        price: 75000,
        displayPrice: "₹75,000",
        subcategory: "Bridal Makeup",
        description: "Exclusive salon brand package with pre-bridal treatments and bridal makeup.",
        image: "/salon-bridal.jpg",
        unit: "package",
      },
    ],
    catering: [
      {
        id: "indian-veg",
        name: "Indian Vegetarian Package",
        price: 800,
        displayPrice: "₹800",
        subcategory: "Indian Cuisine",
        description: "Traditional Indian veg menu with 4 starters, 3 main courses, breads, and desserts.",
        image: "/indian-vegetarian-thali.jpg",
        unit: "per plate",
      },
      {
        id: "indian-nonveg",
        name: "Indian Non-Veg Deluxe",
        price: 1200,
        displayPrice: "₹1,200",
        subcategory: "Indian Cuisine",
        description: "Premium non-veg spread with tandoori, curries, biryanis, and royal desserts.",
        image: "/indian-nonveg-feast.jpg",
        unit: "per plate",
      },
      {
        id: "continental",
        name: "Continental Buffet",
        price: 1000,
        displayPrice: "₹1,000",
        subcategory: "Continental",
        description: "International cuisine with pasta, grills, salads, and continental desserts.",
        image: "/continental-buffet.jpg",
        unit: "per plate",
      },
      {
        id: "chinese",
        name: "Chinese Fusion",
        price: 900,
        displayPrice: "₹900",
        subcategory: "Chinese",
        description: "Authentic Chinese with noodles, fried rice, manchurian, and soups.",
        image: "/chinese-food-spread.jpg",
        unit: "per plate",
      },
      {
        id: "live-counter",
        name: "Live Food Counters",
        price: 25000,
        displayPrice: "₹25,000",
        subcategory: "Live Counters",
        description: "Interactive live cooking stations - dosa, chaat, pasta, grill. For 100 guests.",
        image: "/live-food-counter.jpg",
        unit: "counter",
      },
      {
        id: "desserts",
        name: "Dessert Paradise",
        price: 400,
        displayPrice: "₹400",
        subcategory: "Desserts",
        description: "Extensive dessert buffet with traditional and modern sweets.",
        image: "/dessert-buffet.jpg",
        unit: "per plate",
      },
      {
        id: "beverages",
        name: "Welcome Drinks Package",
        price: 200,
        displayPrice: "₹200",
        subcategory: "Beverages",
        description: "Welcome drinks with mocktails, juices, and specialty beverages.",
        image: "/welcome-drinks.jpg",
        unit: "per guest",
      },
      {
        id: "premium-catering",
        name: "Royal Feast Package",
        price: 2500,
        displayPrice: "₹2,500",
        subcategory: "Indian Cuisine",
        description: "All-inclusive premium with multiple cuisines, live counters, welcome drinks.",
        image: "/royal-wedding-feast.jpg",
        unit: "per plate",
      },
    ],
    "return-gifts": [
      {
        id: "traditional-gifts",
        name: "Traditional Gift Hampers",
        price: 350,
        displayPrice: "₹350",
        subcategory: "Traditional",
        description: "Classic Indian return gifts with sweets, dry fruits, and traditional items.",
        image: "/traditional-return-gifts.jpg",
        unit: "per piece",
      },
      {
        id: "modern-gifts",
        name: "Modern Utility Gifts",
        price: 450,
        displayPrice: "₹450",
        subcategory: "Modern",
        description: "Practical modern gifts like home decor, kitchen items, and gadgets.",
        image: "/modern-return-gifts.jpg",
        unit: "per piece",
      },
      {
        id: "eco-friendly",
        name: "Eco-Friendly Gift Set",
        price: 500,
        displayPrice: "₹500",
        subcategory: "Eco-Friendly",
        description: "Sustainable gifts with plants, reusable items, and organic products.",
        image: "/eco-gifts.jpg",
        unit: "per piece",
      },
      {
        id: "personalized",
        name: "Personalized Gift Collection",
        price: 650,
        displayPrice: "₹650",
        subcategory: "Personalized",
        description: "Customized gifts with names, dates, and special messages.",
        image: "/personalized-gifts.jpg",
        unit: "per piece",
      },
      {
        id: "luxury-gifts",
        name: "Luxury Gift Hampers",
        price: 1200,
        displayPrice: "₹1,200",
        subcategory: "Luxury",
        description: "Premium gifts with international brands and luxury items.",
        image: "/luxury-gifts.jpg",
        unit: "per piece",
      },
      {
        id: "budget-gifts",
        name: "Budget-Friendly Gifts",
        price: 200,
        displayPrice: "₹200",
        subcategory: "Budget-Friendly",
        description: "Economical yet thoughtful gifts perfect for large gatherings.",
        image: "/budget-gifts.jpg",
        unit: "per piece",
      },
    ],
    entertainment: [
      {
        id: "live-band",
        name: "Live Band Performance",
        price: 80000,
        displayPrice: "₹80,000",
        subcategory: "Live Band",
        description: "Professional live band with 5-6 musicians. 3 hours performance.",
        image: "/live-band-wedding.jpg",
        unit: "event",
      },
      {
        id: "dj-night",
        name: "Premium DJ Night",
        price: 45000,
        displayPrice: "₹45,000",
        subcategory: "DJ",
        description: "Professional DJ with premium sound system and lighting. 4 hours.",
        image: "/dj-wedding.jpg",
        unit: "event",
      },
      {
        id: "dancers",
        name: "Professional Dancers",
        price: 35000,
        displayPrice: "₹35,000",
        subcategory: "Dancers",
        description: "Choreographed dance performances by professional troupe. 2 acts.",
        image: "/wedding-dancers.jpg",
        unit: "event",
      },
      {
        id: "magician",
        name: "Magician & Entertainer",
        price: 25000,
        displayPrice: "₹25,000",
        subcategory: "Magician",
        description: "Interactive magic show for guests entertainment. 1.5 hours.",
        image: "/magician-wedding.jpg",
        unit: "event",
      },
      {
        id: "celebrity",
        name: "Celebrity Performer",
        price: 500000,
        displayPrice: "₹5,00,000",
        subcategory: "Celebrity Performer",
        description: "Celebrity artist performance. Price varies based on artist.",
        image: "/celebrity-performance.jpg",
        unit: "event",
      },
      {
        id: "traditional",
        name: "Traditional Artists",
        price: 30000,
        displayPrice: "₹30,000",
        subcategory: "Traditional Artists",
        description: "Classical music, folk dancers, or traditional performers.",
        image: "/traditional-artists.jpg",
        unit: "event",
      },
      {
        id: "complete-entertainment",
        name: "Complete Entertainment Package",
        price: 150000,
        displayPrice: "₹1,50,000",
        subcategory: "Live Band",
        description: "DJ, dancers, and additional entertainment for full evening.",
        image: "/complete-entertainment.jpg",
        unit: "event",
      },
    ],
    mobility: [
      {
        id: "luxury-car",
        name: "Luxury Car for Bride/Groom",
        price: 25000,
        displayPrice: "₹25,000",
        subcategory: "Luxury Cars",
        description: "Mercedes, BMW, or Audi with decoration. Full day service.",
        image: "/luxury-wedding-car.jpg",
        unit: "per day",
      },
      {
        id: "vintage-car",
        name: "Vintage Car Collection",
        price: 40000,
        displayPrice: "₹40,000",
        subcategory: "Vintage Cars",
        description: "Classic vintage cars for royal entry. Multiple options available.",
        image: "/vintage-wedding-car.jpg",
        unit: "per day",
      },
      {
        id: "guest-bus",
        name: "Guest Transportation",
        price: 15000,
        displayPrice: "₹15,000",
        subcategory: "Guest Transportation",
        description: "Luxury buses for guest transportation. 40-50 seater, full day.",
        image: "/guest-bus.jpg",
        unit: "per bus",
      },
      {
        id: "valet",
        name: "Valet Services",
        price: 20000,
        displayPrice: "₹20,000",
        subcategory: "Valet Services",
        description: "Professional valet parking services with 10 staff members.",
        image: "/valet-service.jpg",
        unit: "per event",
      },
      {
        id: "airport",
        name: "Airport Transfer Package",
        price: 8000,
        displayPrice: "₹8,000",
        subcategory: "Airport Transfers",
        description: "Airport pickup and drop services for guests.",
        image: "/airport-transfer.jpg",
        unit: "per trip",
      },
    ],
    "special-events": [
      {
        id: "mehendi",
        name: "Mehendi Ceremony Package",
        price: 85000,
        displayPrice: "₹85,000",
        subcategory: "Mehendi",
        description: "Complete mehendi setup with decor, mehendi artists, music, and refreshments.",
        image: "/mehendi-ceremony.jpg",
        unit: "event",
      },
      {
        id: "sangeet",
        name: "Sangeet Night Package",
        price: 120000,
        displayPrice: "₹1,20,000",
        subcategory: "Sangeet",
        description: "Full sangeet event with stage, DJ, choreography, and entertainment.",
        image: "/sangeet-night.jpg",
        unit: "event",
      },
      {
        id: "haldi",
        name: "Haldi Ceremony Package",
        price: 65000,
        displayPrice: "₹65,000",
        subcategory: "Haldi",
        description: "Traditional haldi setup with decor, photography, and traditional music.",
        image: "/haldi-ceremony.jpg",
        unit: "event",
      },
      {
        id: "complete-events",
        name: "Complete Pre-Wedding Events",
        price: 250000,
        displayPrice: "₹2,50,000",
        subcategory: "Complete Package",
        description: "All three ceremonies - Mehendi, Sangeet, and Haldi with full planning.",
        image: "/pre-wedding-events.jpg",
        unit: "package",
      },
    ],
    invitations: [
      {
        id: "digital-journey",
        name: "Digital Wedding Journey",
        price: 15000,
        displayPrice: "₹15,000",
        subcategory: "Digital Journey",
        description: "Complete digital wedding website with RSVP, gallery, and story.",
        image: "/digital-invitation.jpg",
        unit: "package",
      },
      {
        id: "printed-basic",
        name: "Printed Invitations - Basic",
        price: 50,
        displayPrice: "₹50",
        subcategory: "Printed Invitations",
        description: "Quality printed invitations with envelope. Minimum 100 pieces.",
        image: "/printed-invitation-basic.jpg",
        unit: "per piece",
      },
      {
        id: "printed-premium",
        name: "Printed Invitations - Premium",
        price: 150,
        displayPrice: "₹150",
        subcategory: "Printed Invitations",
        description: "Luxury printed cards with special paper, embossing, and decoration.",
        image: "/printed-invitation-premium.jpg",
        unit: "per piece",
      },
      {
        id: "video-invite",
        name: "Video Invitation",
        price: 8000,
        displayPrice: "₹8,000",
        subcategory: "Video Invitations",
        description: "Animated video invitation with couple's photos and details.",
        image: "/video-invitation.jpg",
        unit: "package",
      },
      {
        id: "e-invite",
        name: "E-Invitation Design",
        price: 3000,
        displayPrice: "₹3,000",
        subcategory: "E-Invites",
        description: "Digital e-invitation design for WhatsApp and social media sharing.",
        image: "/e-invitation.jpg",
        unit: "package",
      },
      {
        id: "hampers-basic",
        name: "Invitation Hampers - Basic",
        price: 500,
        displayPrice: "₹500",
        subcategory: "Hampers",
        description: "Invitation hamper with sweets, dry fruits, and invitation card.",
        image: "/invitation-hamper-basic.jpg",
        unit: "per piece",
      },
      {
        id: "hampers-luxury",
        name: "Invitation Hampers - Luxury",
        price: 1500,
        displayPrice: "₹1,500",
        subcategory: "Hampers",
        description: "Premium hamper with luxury gifts, sweets, and designer packaging.",
        image: "/invitation-hamper-luxury.jpg",
        unit: "per piece",
      },
      {
        id: "complete-stationery",
        name: "Complete Stationery Package",
        price: 25000,
        displayPrice: "₹25,000",
        subcategory: "Printed Invitations",
        description: "Full wedding stationery - invites, thank you cards, menus, signage.",
        image: "/complete-stationery.jpg",
        unit: "package",
      },
      {
        id: "digital-complete",
        name: "Complete Digital Package",
        price: 30000,
        displayPrice: "₹30,000",
        subcategory: "Digital Journey",
        description: "Website, video invite, e-invite, and digital guest management.",
        image: "/digital-complete.jpg",
        unit: "package",
      },
    ],
    "full-planning": [
      {
        id: "basic-planning",
        name: "Basic Wedding Planning",
        price: 150000,
        displayPrice: "₹1,50,000",
        subcategory: "Basic Planning",
        description: "Vendor coordination, timeline management, and day-of coordination.",
        image: "/basic-planning.jpg",
        unit: "package",
      },
      {
        id: "premium-planning",
        name: "Premium Wedding Planning",
        price: 350000,
        displayPrice: "₹3,50,000",
        subcategory: "Premium Planning",
        description: "Complete planning from start to finish with design consultation and vendor management.",
        image: "/premium-planning.jpg",
        unit: "package",
      },
      {
        id: "luxury-planning",
        name: "Luxury Wedding Planning",
        price: 750000,
        displayPrice: "₹7,50,000",
        subcategory: "Luxury Planning",
        description: "White-glove service with exclusive vendors, destination planning, and unlimited revisions.",
        image: "/luxury-planning.jpg",
        unit: "package",
      },
    ],
  }

  const addToCart = (pkg: any, category: string) => {
    setCart([...cart, { ...pkg, category, quantity: 1 }])
  }

  const getFilteredPackages = () => {
    if (selectedCategory === "all" || selectedCategory === "categories") return []

    const categoryPackages = allPackages[selectedCategory as keyof typeof allPackages] || []

    if (selectedSubcategory === "all") {
      return categoryPackages
    }

    return categoryPackages.filter((pkg) => pkg.subcategory === selectedSubcategory)
  }

  const filteredPackages = getFilteredPackages()
  const currentSubcategories = categories.find((cat) => cat.id === selectedCategory)?.subcategories || []

  return (
    <div className="min-h-screen bg-[#F5EFE7]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-[#D4C5B9] sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-serif font-bold">BWG</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input type="search" placeholder="Search services..." className="pl-9 w-64 bg-white" />
              </div>
              <Link href="/customer/selection">
                <Button variant="outline" size="sm" className="relative bg-transparent">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Selection
                  {cart.length > 0 && <Badge className="absolute -top-2 -right-2 bg-[#C4A574]">{cart.length}</Badge>}
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button variant="outline" size="sm">
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold mb-2">Welcome to BWG Wedding Services</h2>
          <p className="text-foreground/60">Select and customize services for your event. Get instant quote.</p>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => {
              setSelectedCategory("all")
              setSelectedSubcategory("all")
            }}
            className={selectedCategory === "all" ? "bg-[#C4A574] hover:bg-[#B39566] text-white" : ""}
          >
            All Services
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              onClick={() => {
                setSelectedCategory(cat.id)
                setSelectedSubcategory("all")
              }}
              className={selectedCategory === cat.id ? "bg-[#C4A574] hover:bg-[#B39566] text-white" : ""}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Subcategory filters */}
        {selectedCategory !== "all" && selectedCategory !== "categories" && currentSubcategories.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-foreground/70 mb-3">Filter by Type:</h3>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedSubcategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSubcategory("all")}
                className={selectedSubcategory === "all" ? "bg-[#6B9BD1] hover:bg-[#5A88BC] text-white" : ""}
              >
                All
              </Button>
              {currentSubcategories.map((subcat) => (
                <Button
                  key={subcat}
                  variant={selectedSubcategory === subcat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSubcategory(subcat)}
                  className={selectedSubcategory === subcat ? "bg-[#6B9BD1] hover:bg-[#5A88BC] text-white" : ""}
                >
                  {subcat}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Service Categories Grid */}
        {(selectedCategory === "all" || selectedCategory === "categories") && (
          <div className="mb-12">
            <h3 className="text-2xl font-serif font-semibold mb-6">Service Categories</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id)
                    setSelectedSubcategory("all")
                  }}
                  className="group text-left"
                >
                  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={category.image || `/placeholder.svg?height=300&width=400&query=${category.name}`}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-lg mb-1">{category.name}</h4>
                      <p className="text-sm text-foreground/60">{category.packages}</p>
                      <p className="text-xs text-[#C4A574] mt-1">{category.billingType}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Packages Grid */}
        {selectedCategory !== "all" && selectedCategory !== "categories" && (
          <div>
            <h3 className="text-2xl font-serif font-semibold mb-6 capitalize">
              {selectedCategory.replace("-", " ")} Packages
              {selectedSubcategory !== "all" && ` - ${selectedSubcategory}`}
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredPackages.map((pkg: any) => (
                <div
                  key={pkg.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all group"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={pkg.image || `/placeholder.svg?height=300&width=400&query=${pkg.name}`}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs text-[#6B9BD1] font-medium mb-1">{pkg.subcategory}</div>
                    <h4 className="font-semibold text-lg mb-2">{pkg.name}</h4>
                    <p className="text-sm text-foreground/70 mb-3 line-clamp-2">{pkg.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-[#C4A574]">{pkg.displayPrice}</span>
                        <span className="text-xs text-foreground/50 ml-1">/ {pkg.unit}</span>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => addToCart(pkg, selectedCategory)}
                        className="bg-[#C4A574] hover:bg-[#B39566] text-white"
                      >
                        Add to Selection
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default function CustomerPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CustomerContent />
    </Suspense>
  )
}
