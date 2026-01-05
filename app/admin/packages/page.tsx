"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, Share2 } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export default function AdminPackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const categories = [
    "Photography",
    "Decor",
    "Makeup",
    "Catering",
    "Return Gifts",
    "Entertainment",
    "Mobility Services",
    "Special Events",
    "Invitations & Digital",
    "Full Wedding Planning",
  ]

  const packages = [
    {
      id: 1,
      name: "Classic Photography Shoot",
      category: "Photography",
      price: "₹15,000",
      subcategory: "Classic Shoot",
      status: "Active",
    },
    {
      id: 2,
      name: "Premium Stage Decor",
      category: "Decor",
      price: "₹1,20,000",
      subcategory: "Stage Decoration",
      status: "Active",
    },
    {
      id: 3,
      name: "Bridal Makeup Basic",
      category: "Makeup",
      price: "₹18,000",
      subcategory: "Bridal Makeup",
      status: "Active",
    },
  ]

  const handleShareCatalog = () => {
    const catalogLink = `${window.location.origin}/customer`
    navigator.clipboard.writeText(catalogLink)
    alert("Catalog link copied! Share via WhatsApp, Email or SMS")
  }

  return (
    <div className="flex min-h-screen bg-[oklch(0.22_0.02_250)]">
      <AdminSidebar />

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white mb-2">Package Management</h1>
            <p className="text-white/60 text-sm">Create, edit, and manage service packages</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleShareCatalog} className="bg-[#6B9BD1] hover:bg-[#5A88BC] text-white">
              <Share2 className="w-4 h-4 mr-2" />
              Share Catalog
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#C4A574] hover:bg-[#B39566] text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Package
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Package</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat} value={cat.toLowerCase().replace(/ /g, "-")}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Subcategory</Label>
                      <Input placeholder="e.g., Classic Shoot" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Package Name</Label>
                    <Input placeholder="Enter package name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Detailed package description" rows={3} />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Price (₹)</Label>
                      <Input type="number" placeholder="15000" />
                    </div>
                    <div className="space-y-2">
                      <Label>Unit</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="package">Package</SelectItem>
                          <SelectItem value="per-plate">Per Plate</SelectItem>
                          <SelectItem value="per-person">Per Person</SelectItem>
                          <SelectItem value="per-piece">Per Piece</SelectItem>
                          <SelectItem value="event">Event</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select defaultValue="active">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Package Image URL</Label>
                    <Input placeholder="https://example.com/image.jpg" />
                  </div>
                </div>
                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-[#C4A574] hover:bg-[#B39566]">Save Package</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("all")}
              className={selectedCategory === "all" ? "bg-[#C4A574]" : ""}
            >
              All Categories
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className={selectedCategory === cat ? "bg-[#C4A574]" : ""}
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Packages Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Package Name</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Subcategory</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Price</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium">{pkg.name}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{pkg.category}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{pkg.subcategory}</td>
                    <td className="py-4 px-4 text-sm font-semibold text-[#C4A574]">{pkg.price}</td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {pkg.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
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
