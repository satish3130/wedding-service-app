import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[#F5EFE7] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-lg shadow-xl p-12 text-center relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#E8D5C4]/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#C4A574]/20 rounded-full blur-3xl" />

          <div className="relative">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#C4A574] to-[#B39566] flex items-center justify-center">
              <CheckCircle2 className="w-16 h-16 text-white" />
            </div>

            <h1 className="text-4xl font-serif font-bold mb-4">Thank You!</h1>
            <p className="text-lg text-foreground/70 mb-6 max-w-md mx-auto">
              A BWG representative will contact you shortly to confirm your booking details.
            </p>

            <div className="bg-[#F5EFE7] rounded-lg p-6 mb-8 inline-block">
              <div className="text-sm text-foreground/60 mb-1">Your Booking Reference</div>
              <div className="text-3xl font-bold text-[#C4A574]">#BWG1534</div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-foreground/60">We've sent a confirmation email with all the details.</p>
              <Link href="/customer">
                <Button className="bg-[#C4A574] hover:bg-[#B39566] text-white px-8">Back to Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
