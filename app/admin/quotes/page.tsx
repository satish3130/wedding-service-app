"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Download, Send, Eye, Search, Filter } from "lucide-react"

export default function AdminQuotesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const quotes = [
    {
      id: "BWG1534",
      customerName: "Amelia Johnson",
      eventDate: "2026-03-15",
      generatedDate: "2026-01-05",
      total: 440000,
      status: "Sent",
      services: ["Photography", "Catering", "Decor"],
    },
    {
      id: "BWG1535",
      customerName: "Rajesh Sharma",
      eventDate: "2026-04-20",
      generatedDate: "2026-01-04",
      total: 500000,
      status: "Accepted",
      services: ["Full Planning", "Entertainment"],
    },
    {
      id: "BWG1536",
      customerName: "Priya Patel",
      eventDate: "2026-05-10",
      generatedDate: "2026-01-03",
      total: 355000,
      status: "Draft",
      services: ["Makeup", "Photography", "Special Events"],
    },
  ]

  return (
    <div className="flex min-h-screen bg-[oklch(0.22_0.02_250)]">
      <AdminSidebar />

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white mb-2">Quote Manager</h1>
            <p className="text-white/60 text-sm">Generate, send, and track customer quotes</p>
          </div>
          <Button className="bg-[#C4A574] hover:bg-[#B39566] text-white">+ Create New Quote</Button>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <Input
              placeholder="Search by customer name or quote ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-white/10 border-white/20 text-white placeholder:text-white/40"
            />
          </div>
          <Button variant="outline" className="border-white/20 text-white bg-transparent">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Quotes Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Quote ID</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Event Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Services</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((quote) => (
                  <tr key={quote.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <span className="font-mono font-medium text-[#C4A574]">{quote.id}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium">{quote.customerName}</div>
                      <div className="text-xs text-foreground/60">
                        Generated {new Date(quote.generatedDate).toLocaleDateString("en-US")}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm">
                      {new Date(quote.eventDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1">
                        {quote.services.slice(0, 2).map((service) => (
                          <Badge key={service} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                        {quote.services.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{quote.services.length - 2}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#C4A574]">₹{quote.total.toLocaleString("en-IN")}</td>
                    <td className="py-4 px-4">
                      <Badge
                        className={
                          quote.status === "Accepted"
                            ? "bg-green-100 text-green-800"
                            : quote.status === "Sent"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                        }
                      >
                        {quote.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
