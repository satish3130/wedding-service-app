import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Menu } from "lucide-react"
import { PackageSelector } from "@/components/package-selector"
import { Suspense } from "react"

function PackagesContent() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto p-4 md:p-6">
        <div className="flex items-center justify-between mb-6">
          <Link href="/services">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Photography</span>
            <Button variant="outline" size="sm">
              View Suit
            </Button>
          </div>
          <Button variant="ghost" size="icon">
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        <h1 className="text-2xl font-bold mb-6 text-balance">Select & Customize Packages</h1>

        <PackageSelector />
      </div>
    </div>
  )
}

export default function PackagesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PackagesContent />
    </Suspense>
  )
}
