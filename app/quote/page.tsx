"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Download, Check, FileText, CreditCard, Building2 } from "lucide-react"
import { useRouter } from "next/navigation"

export default function QuotePage() {
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState<"full" | "partial" | null>(null)

  const quoteData = {
    quoteId: "BWG1534",
    customerName: "Amrelia Sharma",
    eventDate: "March 15, 2026",
    items: [
      {
        category: "Photography",
        name: "Gold: Concoursie Prewedding",
        subcategory: "Pre-Wedding Shoot",
        quantity: 1,
        price: 70000,
        file: "AU45588",
      },
      {
        category: "Catering",
        name: "Elite: Gourmet Plated",
        subcategory: "Continental Cuisine",
        quantity: 100,
        pricePerUnit: 1500,
        price: 150000,
        file: "doc_catering.pdf",
      },
      {
        category: "Decor",
        name: "Piece",
        subcategory: "Stage Decoration",
        quantity: 1,
        price: 45000,
        file: "",
      },
    ],
    subtotal: 265000,
    tax: 23850, // 9% GST
    total: 288850,
  }

  const handleProceedToPayment = () => {
    if (!paymentMethod) {
      alert("Please select a payment option")
      return
    }
    router.push("/payment")
  }

  return (
    <div className="min-h-screen bg-[#F5EFE7]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-[#D4C5B9]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/customer/selection">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-xl font-serif font-bold">QUOTE VIEW</h1>
            </div>
            <div className="text-sm text-foreground/60">
              Due on {quoteData.eventDate} • {quoteData.quoteId}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Quote Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-white p-8">
              {/* Customer Info */}
              <div className="flex items-start gap-6 pb-6 border-b border-gray-200">
                <div className="flex-shrink-0">
                  <div className="w-32 h-40 bg-gradient-to-br from-[#E8D5C4] to-[#D4C5B9] rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/chatgpt-20image-20jan-205-2c-202026-2c-2003-06-59-20pm.png"
                      alt="Wedding"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-serif font-bold mb-2">
                    Thank You {quoteData.customerName.split(" ")[0]}!
                  </h2>
                  <p className="text-foreground/70 mb-4 text-balance">
                    Your best choice to memorize your big day. Our selected services will create unforgettable memories
                    with adorable and perfect moments.
                  </p>
                  <div className="flex gap-4 text-sm">
                    <div>
                      <span className="text-foreground/60">Event Date:</span>
                      <span className="ml-2 font-medium">{quoteData.eventDate}</span>
                    </div>
                    <div>
                      <span className="text-foreground/60">Quote ID:</span>
                      <span className="ml-2 font-medium text-[#C4A574]">{quoteData.quoteId}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Tabs */}
              <div className="flex gap-4 py-4 border-b border-gray-200 overflow-x-auto">
                {["Photography", "Catering", "Decor", "Makeup", "Entertainment"].map((tab) => (
                  <button
                    key={tab}
                    className="py-2 px-4 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-[#F5EFE7] rounded-lg transition-colors whitespace-nowrap"
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Quote Items */}
              <div className="py-6">
                <h3 className="font-semibold text-lg mb-4">Selected Services</h3>
                <div className="space-y-4">
                  {quoteData.items.map((item, index) => (
                    <div key={index} className="flex justify-between py-4 border-b border-gray-100 last:border-0">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-[#C4A574] bg-[#F5EFE7] px-2 py-1 rounded">
                            {item.category}
                          </span>
                        </div>
                        <div className="font-semibold">{item.name}</div>
                        <div className="text-sm text-foreground/60">
                          {item.subcategory} • Qty: {item.quantity}
                          {item.pricePerUnit && ` • ₹${item.pricePerUnit.toLocaleString("en-IN")} per unit`}
                        </div>
                        {item.file && (
                          <div className="text-xs text-foreground/40 mt-1">
                            <FileText className="w-3 h-3 inline mr-1" />
                            {item.file}
                          </div>
                        )}
                      </div>
                      <div className="text-right ml-4">
                        <div className="font-bold text-lg">₹{item.price.toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing Breakdown */}
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Subtotal</span>
                    <span className="font-medium">₹{quoteData.subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Tax (9% GST)</span>
                    <span className="font-medium">₹{quoteData.tax.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="font-semibold text-lg">Total</span>
                    <span className="font-bold text-2xl text-[#C4A574]">
                      ₹{quoteData.total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="bg-[#F5EFE7] rounded-lg p-4 mt-4">
                <h4 className="font-semibold text-sm mb-2">Important Notes</h4>
                <p className="text-sm text-foreground/70">
                  Best arrangements within 100 kms. Final determination depends on budget and venue. Special services
                  available - contact us 24 hours before the event for additional requests.
                </p>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="outline" className="border-[#C4A574] text-[#8B7355] bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </Card>
          </div>

          {/* Right Column - Payment Options */}
          <div className="space-y-6">
            <Card className="bg-white p-6">
              <h3 className="font-serif font-bold text-xl mb-4">Payment Options</h3>

              <div className="space-y-3">
                {/* Full Payment Option */}
                <button
                  onClick={() => setPaymentMethod("full")}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === "full"
                      ? "border-[#C4A574] bg-[#F5EFE7]"
                      : "border-gray-200 hover:border-[#E8D5C4]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                        paymentMethod === "full" ? "border-[#C4A574] bg-[#C4A574]" : "border-gray-300"
                      }`}
                    >
                      {paymentMethod === "full" && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        Full Payment
                      </div>
                      <div className="text-sm text-foreground/60 mt-1">Pay complete amount now</div>
                      <div className="text-lg font-bold text-[#C4A574] mt-2">
                        ₹{quoteData.total.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Partial Payment Option */}
                <button
                  onClick={() => setPaymentMethod("partial")}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === "partial"
                      ? "border-[#C4A574] bg-[#F5EFE7]"
                      : "border-gray-200 hover:border-[#E8D5C4]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                        paymentMethod === "partial" ? "border-[#C4A574] bg-[#C4A574]" : "border-gray-300"
                      }`}
                    >
                      {paymentMethod === "partial" && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        Advance Payment (30%)
                      </div>
                      <div className="text-sm text-foreground/60 mt-1">Book with advance, pay rest later</div>
                      <div className="text-lg font-bold text-[#C4A574] mt-2">
                        ₹{Math.round(quoteData.total * 0.3).toLocaleString("en-IN")}
                      </div>
                      <div className="text-xs text-foreground/50 mt-1">
                        Balance: ₹{Math.round(quoteData.total * 0.7).toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                </button>
              </div>

              <Button
                onClick={handleProceedToPayment}
                disabled={!paymentMethod}
                className="w-full mt-6 bg-[#C4A574] hover:bg-[#B39566] text-white py-6 text-lg disabled:opacity-50"
              >
                Proceed to Payment
              </Button>
            </Card>

            {/* Contact Card */}
            <Card className="bg-gradient-to-br from-[#C4A574] to-[#B39566] text-white p-6">
              <h4 className="font-semibold mb-2">Need Help?</h4>
              <p className="text-sm text-white/90 mb-4">
                Our team is available 24/7 to assist you with your wedding planning.
              </p>
              <Button variant="outline" className="w-full bg-white text-[#8B7355] hover:bg-white/90">
                Contact Us
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
