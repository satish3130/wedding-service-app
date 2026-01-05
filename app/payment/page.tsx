"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, CreditCard, Building2, Smartphone, Check } from "lucide-react"
import { useRouter } from "next/navigation"

export default function PaymentPage() {
  const router = useRouter()
  const [selectedMethod, setSelectedMethod] = useState<"card" | "upi" | "netbanking" | null>(null)

  const paymentMethods = [
    { id: "card", icon: CreditCard, label: "Credit/Debit Card", description: "Visa, Mastercard, Amex" },
    { id: "upi", icon: Smartphone, label: "UPI", description: "Google Pay, PhonePe, Paytm" },
    { id: "netbanking", icon: Building2, label: "Net Banking", description: "All major banks" },
  ]

  const handlePayment = () => {
    // Process payment
    router.push("/thank-you")
  }

  return (
    <div className="min-h-screen bg-[#F5EFE7]">
      <header className="bg-white/80 backdrop-blur-sm border-b border-[#D4C5B9]">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/quote">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-serif font-bold">Payment</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="bg-white p-8">
          <h2 className="text-2xl font-serif font-bold mb-6">Select Payment Method</h2>

          <div className="space-y-3 mb-8">
            {paymentMethods.map((method) => {
              const Icon = method.icon
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id as any)}
                  className={`w-full p-4 rounded-lg border-2 transition-all ${
                    selectedMethod === method.id
                      ? "border-[#C4A574] bg-[#F5EFE7]"
                      : "border-gray-200 hover:border-[#E8D5C4]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedMethod === method.id ? "border-[#C4A574] bg-[#C4A574]" : "border-gray-300"
                      }`}
                    >
                      {selectedMethod === method.id && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <Icon className="w-6 h-6 text-[#C4A574]" />
                    <div className="flex-1 text-left">
                      <div className="font-semibold">{method.label}</div>
                      <div className="text-sm text-foreground/60">{method.description}</div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {selectedMethod === "card" && (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Card Number</label>
                <Input placeholder="1234 5678 9012 3456" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Expiry Date</label>
                  <Input placeholder="MM/YY" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">CVV</label>
                  <Input placeholder="123" type="password" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Cardholder Name</label>
                <Input placeholder="Name on card" />
              </div>
            </div>
          )}

          {selectedMethod === "upi" && (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">UPI ID</label>
                <Input placeholder="yourname@upi" />
              </div>
            </div>
          )}

          {selectedMethod === "netbanking" && (
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">Select Bank</label>
                <select className="w-full p-2 border border-gray-300 rounded-lg">
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>SBI</option>
                  <option>Axis Bank</option>
                </select>
              </div>
            </div>
          )}

          <div className="bg-[#F5EFE7] rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="font-medium">Amount to Pay</span>
              <span className="text-2xl font-bold text-[#C4A574]">₹86,655</span>
            </div>
          </div>

          <Button
            onClick={handlePayment}
            disabled={!selectedMethod}
            className="w-full bg-[#C4A574] hover:bg-[#B39566] text-white py-6 text-lg disabled:opacity-50"
          >
            Pay Now
          </Button>
        </Card>
      </main>
    </div>
  )
}
