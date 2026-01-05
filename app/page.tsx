import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F5EFE7]">
      {/* Header */}
      <header className="border-b border-[#D4C5B9] bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-serif font-bold">BWG</h1>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="text-foreground/70 hover:text-foreground">
              Home
            </Link>
            <Link href="/services" className="text-foreground/70 hover:text-foreground">
              Services
            </Link>
            <Link href="#" className="text-foreground/70 hover:text-foreground">
              Packages
            </Link>
            <Link href="#" className="text-foreground/70 hover:text-foreground">
              Planning
            </Link>
            <Link href="#" className="text-foreground/70 hover:text-foreground">
              Help
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/admin/login">
              <Button variant="outline" size="sm" className="border-[#C4A574] text-[#8B7355] bg-transparent">
                Admin
              </Button>
            </Link>
            <Link href="/customer">
              <Button size="sm" className="bg-[#C4A574] hover:bg-[#B39566] text-white">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-balance leading-tight">
              Welcome to BWG Wedding Services
            </h2>
            <p className="text-lg text-foreground/70 text-pretty leading-relaxed">
              Your dream wedding starts here! Discover our specialized wedding services designed for your special day.
              From stunning photography to exquisite decor, we bring your vision to life.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/customer">
                <Button size="lg" className="bg-[#C4A574] hover:bg-[#B39566] text-white">
                  Explore Services
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-[#C4A574] text-[#8B7355] bg-transparent">
                Get Started
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-full overflow-hidden border-8 border-white shadow-xl">
                  <img src="/elegant-wedding-portrait.png" alt="Wedding couple" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-xl translate-y-8">
                  <img src="/gallery-2.jpg" alt="Wedding rings" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 translate-y-12">
                <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-xl">
                  <img src="/wedding-ceremony-outdoor.jpg" alt="Wedding ceremony" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] rounded-full overflow-hidden border-8 border-white shadow-xl">
                  <img src="/elegant-wedding-reception.png" alt="Reception" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#E8D5C4]/30 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#C4A574]/20 rounded-full blur-2xl" />
          </div>
        </div>
      </section>

      {/* Welcome to Zwag Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-serif font-bold mb-3">
              Welcome to <span className="italic">Zwag</span>
            </h3>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Make your special day unforgettable with our comprehensive wedding services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Link href="/customer?category=photography" className="group">
              <div className="bg-[#F5EFE7] rounded-xl overflow-hidden transition-transform hover:scale-105">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/professional-wedding-photography-equipment.jpg"
                    alt="Photography"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-semibold mb-2">Photography</h4>
                  <p className="text-sm text-foreground/70 text-pretty">
                    Capture every precious moment with our professional photographers
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/customer?category=decor" className="group">
              <div className="bg-[#F5EFE7] rounded-xl overflow-hidden transition-transform hover:scale-105">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/elegant-wedding-decoration-floral.jpg"
                    alt="Decor"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-semibold mb-2">Decor</h4>
                  <p className="text-sm text-foreground/70 text-pretty">
                    Transform your venue with stunning decorations and floral arrangements
                  </p>
                </div>
              </div>
            </Link>

            <Link href="/customer?category=makeup" className="group">
              <div className="bg-[#F5EFE7] rounded-xl overflow-hidden transition-transform hover:scale-105">
                <div className="aspect-video overflow-hidden">
                  <img
                    src="/bridal-makeup-artist-tools.jpg"
                    alt="Makeup"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-serif font-semibold mb-2">Makeup</h4>
                  <p className="text-sm text-foreground/70 text-pretty">
                    Look your absolute best with our expert makeup artists
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
