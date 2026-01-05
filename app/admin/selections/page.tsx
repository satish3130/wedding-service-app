"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Eye, FileText, MessageSquare, Phone, Mail } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export default function AdminSelectionsPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)

  const customerSelections = [
    {
      id: 1,
      customerName: "Amelia Johnson",
      email: "amelia.j@email.com",
      phone: "+91 95001 29266",
      eventDate: "2026-03-15",
      submittedDate: "2026-01-05",
      status: "New",
      items: [
        { category: "Photography", package: "Gold Photography Package", price: 70000, quantity: 1 },
        { category: "Catering", package: "Royal Feast Package", price: 2500, quantity: 100, unit: "per plate" },
        { category: "Decor", package: "Premium Stage Design", price: 120000, quantity: 1 },
      ],
      total: 440000,
      notes: "Need vegetarian catering options and outdoor photography setup",
      venue: "The Grand Palace, Mumbai",
      guestCount: 300,
    },
    {
      id: 2,
      customerName: "Rajesh Sharma",
      email: "rajesh.sharma@email.com",
      phone: "+91 98765 43210",
      eventDate: "2026-04-20",
      submittedDate: "2026-01-04",
      status: "Quote Sent",
      items: [
        { category: "Full Planning", package: "Premium Wedding Planning", price: 350000, quantity: 1 },
        { category: "Entertainment", package: "Complete Entertainment Package", price: 150000, quantity: 1 },
      ],
      total: 500000,
      notes: "Destination wedding in Goa, need complete planning services",
      venue: "Beachside Resort, Goa",
      guestCount: 200,
    },
    {
      id: 3,
      customerName: "Priya Patel",
      email: "priya.patel@email.com",
      phone: "+91 87654 32109",
      eventDate: "2026-05-10",
      submittedDate: "2026-01-03",
      status: "Follow-up",
      items: [
        { category: "Makeup", package: "HD Premium Bridal", price: 50000, quantity: 1 },
        { category: "Photography", package: "Cinematic Shoot", price: 55000, quantity: 1 },
        { category: "Special Events", package: "Complete Pre-Wedding Events", price: 250000, quantity: 1 },
      ],
      total: 355000,
      notes: "Traditional South Indian wedding, need mehendi and sangeet setup",
      venue: "Convention Center, Bangalore",
      guestCount: 500,
    },
  ]

  const generateQuote = (customer: any) => {
    // In a real app, this would create a quote in the database
    alert(`Quote generated for ${customer.customerName}! Quote ID: BWG${1000 + customer.id}`)
  }

  return (
    <div className="flex min-h-screen bg-[oklch(0.22_0.02_250)]">
      <AdminSidebar />

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white mb-2">Customer Selections</h1>
            <p className="text-white/60 text-sm">View and manage customer service selections and quote requests</p>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 mb-6">
          <Button variant="outline" size="sm" className="bg-white/10 text-white border-white/20">
            All
          </Button>
          <Button variant="outline" size="sm" className="text-white/70 border-white/20 bg-transparent">
            New
          </Button>
          <Button variant="outline" size="sm" className="text-white/70 border-white/20 bg-transparent">
            Quote Sent
          </Button>
          <Button variant="outline" size="sm" className="text-white/70 border-white/20 bg-transparent">
            Follow-up
          </Button>
          <Button variant="outline" size="sm" className="text-white/70 border-white/20 bg-transparent">
            Confirmed
          </Button>
        </div>

        {/* Customer Selection Cards */}
        <div className="grid gap-6">
          {customerSelections.map((customer) => (
            <Card key={customer.id} className="bg-white p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{customer.customerName}</h3>
                    <Badge
                      className={
                        customer.status === "New"
                          ? "bg-blue-100 text-blue-800"
                          : customer.status === "Quote Sent"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                      }
                    >
                      {customer.status}
                    </Badge>
                  </div>
                  <div className="flex gap-4 text-sm text-foreground/60">
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {customer.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      {customer.phone}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-foreground/60 mb-1">Event Date</div>
                  <div className="font-semibold">
                    {new Date(customer.eventDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 py-4 border-y border-gray-200">
                <div>
                  <div className="text-sm text-foreground/60 mb-2">Selected Services ({customer.items.length})</div>
                  <div className="space-y-2">
                    {customer.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start text-sm">
                        <div className="flex-1">
                          <div className="font-medium">{item.package}</div>
                          <div className="text-foreground/60 text-xs">
                            {item.category} • Qty: {item.quantity}
                            {item.unit && ` ${item.unit}`}
                          </div>
                        </div>
                        <div className="font-semibold text-[#C4A574]">₹{item.price.toLocaleString("en-IN")}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-foreground/60 mb-2">Event Details</div>
                  <div className="space-y-1 text-sm">
                    <div>
                      <span className="text-foreground/60">Venue:</span> {customer.venue}
                    </div>
                    <div>
                      <span className="text-foreground/60">Guests:</span> {customer.guestCount}
                    </div>
                    {customer.notes && (
                      <div>
                        <span className="text-foreground/60">Notes:</span>
                        <p className="text-foreground/80 mt-1 line-clamp-2">{customer.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center mt-4">
                <div>
                  <div className="text-sm text-foreground/60">Total Amount</div>
                  <div className="text-2xl font-bold text-[#C4A574]">₹{customer.total.toLocaleString("en-IN")}</div>
                  <div className="text-xs text-foreground/50">
                    Submitted {new Date(customer.submittedDate).toLocaleDateString("en-US")}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedCustomer(customer)}
                    className="bg-transparent"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => generateQuote(customer)}
                    className="bg-[#C4A574] hover:bg-[#B39566] text-white"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Quote
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Customer Details Dialog */}
        <Dialog open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Customer Selection Details</DialogTitle>
            </DialogHeader>
            {selectedCustomer && (
              <div className="space-y-6 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-1">Customer Name</div>
                    <div className="font-semibold">{selectedCustomer.customerName}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-1">Event Date</div>
                    <div className="font-semibold">
                      {new Date(selectedCustomer.eventDate).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-1">Email</div>
                    <div>{selectedCustomer.email}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-1">Phone</div>
                    <div>{selectedCustomer.phone}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-1">Venue</div>
                    <div>{selectedCustomer.venue}</div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-1">Guest Count</div>
                    <div>{selectedCustomer.guestCount}</div>
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-foreground/60 mb-2">Selected Services</div>
                  <div className="space-y-3">
                    {selectedCustomer.items.map((item: any, idx: number) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="text-xs text-[#C4A574] font-medium mb-1">{item.category}</div>
                            <div className="font-semibold">{item.package}</div>
                            <div className="text-sm text-foreground/60 mt-1">
                              Quantity: {item.quantity}
                              {item.unit && ` ${item.unit}`}
                            </div>
                          </div>
                          <div className="text-lg font-bold text-[#C4A574]">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {selectedCustomer.notes && (
                  <div>
                    <div className="text-sm font-medium text-foreground/60 mb-2">Additional Notes</div>
                    <div className="p-4 bg-gray-50 rounded-lg text-sm">{selectedCustomer.notes}</div>
                  </div>
                )}

                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="text-lg font-semibold">Total Amount</div>
                    <div className="text-3xl font-bold text-[#C4A574]">
                      ₹{selectedCustomer.total.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => generateQuote(selectedCustomer)}
                    className="flex-1 bg-[#C4A574] hover:bg-[#B39566] text-white"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Quote
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
