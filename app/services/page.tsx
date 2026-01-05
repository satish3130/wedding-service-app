import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Menu } from "lucide-react"
import { ServiceCategories } from "@/components/service-categories"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="flex items-center justify-between mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon">
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2 text-balance">BWG Wedding Services</h1>
            <p className="text-muted-foreground text-balance">
              Select and customize services for your event. Get instant quote.
            </p>
          </div>

          <Link href="/packages">
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              View Wedding Services
            </Button>
          </Link>

          <ServiceCategories />
        </div>
      </div>
    </div>
  )
}
