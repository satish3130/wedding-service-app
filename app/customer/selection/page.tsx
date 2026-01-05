"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Plus, Minus, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SelectionSummaryPage() {
  const router = useRouter()
  const [selections, setSelections] = useState([
    {
      id: 1,
      category: "Photography",
      package: "Gold: Concoursie Prewedding",
      price: 70000,
      quantity: 1,
      subcategory: "Pre-Wedding Shoot",
    },
    {
      id: 2,
      category: "Catering",
      package: "Elite: Gourmet Plated",
      price: 1500,
      priceUnit: "per plate",
      quantity: 100,
      subcategory: "Continental Cuisine",
    },
    {
      id: 3,
      category: "Decor",
      package: "Piece",
      price: 45000,
      quantity: 1,
      subcategory: "Stage Decoration",
    },
  ])

  const [eventDetails, setEventDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventDate: "",
    venue: "",
    guestCount: "",
    notes: "",
  })

  const updateQuantity = (id: number, delta: number) => {
    setSelections((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)),
    )
  }

  const removeItem = (id: number) => {
    setSelections((prev) => prev.filter((item) => item.id !== id))
  }

  const calculateItemTotal = (item: (typeof selections)[0]) => {
    return item.price * item.quantity
  }

  const calculateTotal = () => {
    return selections.reduce((sum, item) => sum + calculateItemTotal(item), 0)
  }

  const handleRequestQuote = () => {
    // Store data and navigate to quote
    router.push("/quote")
  }

  return (
    <div className="min-h-screen bg-[#F5EFE7]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-[#D4C5B9] sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/customer">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-xl font-serif font-bold">Selection Summary</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Selection Items */}
          <div>
            <h2 className="text-2xl font-serif font-bold mb-6">Your Selections</h2>

            <div className="space-y-4">
              {selections.map((item) => (
                <Card key={item.id} className="p-4 bg-white">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="text-sm text-[#C4A574] font-medium">{item.category}</div>
                      <div className="font-semibold mb-1">{item.package}</div>
                      <div className="text-sm text-foreground/60">{item.subcategory}</div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-12 text-center font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 bg-transparent"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-foreground/60">
                        ₹{item.price.toLocaleString("en-IN")} {item.priceUnit || ""}
                      </div>
                      <div className="font-bold text-[#C4A574]">
                        ₹{calculateItemTotal(item).toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Total */}
            <Card className="p-6 bg-gradient-to-br from-[#C4A574] to-[#B39566] text-white mt-6">
              <div className="flex justify-between items-center">
                <div className="text-lg font-medium">Total Amount</div>
                <div className="text-3xl font-bold">₹{calculateTotal().toLocaleString("en-IN")}</div>
              </div>
            </Card>
          </div>

          {/* Right Column - Event Details Form */}
          <div>
            <h2 className="text-2xl font-serif font-bold mb-6">Tell Us About Your Wedding</h2>

            <Card className="p-6 bg-white">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input
                    placeholder="Enter your full name"
                    value={eventDetails.fullName}
                    onChange={(e) => setEventDetails({ ...eventDetails, fullName: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={eventDetails.email}
                      onChange={(e) => setEventDetails({ ...eventDetails, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone *</label>
                    <Input
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={eventDetails.phone}
                      onChange={(e) => setEventDetails({ ...eventDetails, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Event Date *</label>
                    <Input
                      type="date"
                      value={eventDetails.eventDate}
                      onChange={(e) => setEventDetails({ ...eventDetails, eventDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Guest Count</label>
                    <Input
                      type="number"
                      placeholder="200"
                      value={eventDetails.guestCount}
                      onChange={(e) => setEventDetails({ ...eventDetails, guestCount: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Venue</label>
                  <Input
                    placeholder="Event venue location"
                    value={eventDetails.venue}
                    onChange={(e) => setEventDetails({ ...eventDetails, venue: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Additional Notes</label>
                  <Textarea
                    placeholder="Any specific requirements or questions..."
                    rows={4}
                    value={eventDetails.notes}
                    onChange={(e) => setEventDetails({ ...eventDetails, notes: e.target.value })}
                  />
                </div>

                <Button
                  className="w-full bg-[#C4A574] hover:bg-[#B39566] text-white py-6 text-lg"
                  onClick={handleRequestQuote}
                >
                  Request Quote
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
