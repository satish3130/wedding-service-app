import { Button } from "@/components/ui/button"
import { AdminSidebar } from "@/components/admin-sidebar"
import { BarChart3, Users, DollarSign, Calendar } from "lucide-react"

const recentSelections = [
  {
    id: 1,
    customer: "Amelia Johnson",
    image: "/woman-portrait.png",
    service: "Photography",
    date: "Sept 1 15:30",
    amount: "₹ 95,850",
    status: "Pending and Follow",
  },
  {
    id: 2,
    customer: "Sophie Martinez",
    image: "/woman-portrait-2.png",
    service: "Decor",
    date: "Sept 7 18:47",
    amount: "₹ 35,000",
    status: "Planned and Follow",
  },
  {
    id: 3,
    customer: "Emma Wilson",
    image: "/woman-portrait-3.png",
    service: "Makeup",
    date: "Sept 11 13:00",
    amount: "₹ 78,050",
    status: "Planned and Follow",
  },
  {
    id: 4,
    customer: "Isabella Brown",
    image: "/woman-portrait-4.png",
    service: "E-invitage",
    date: "Sept 7 16:47",
    amount: "109,800",
    status: "Delivered Refund",
  },
  {
    id: 5,
    customer: "Olivia Davis",
    image: "/woman-portrait-5.png",
    service: "Entertainment",
    date: "Sept 7 18:47",
    amount: "7 14,580",
    status: "Delivered Refund",
  },
]

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-[oklch(0.22_0.02_250)]">
      <AdminSidebar />

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-white mb-2">Dashboard</h1>
            <p className="text-white/60 text-sm">Check the activities you attended to and create an optimal space</p>
          </div>
          <Button className="bg-[#C4A574] hover:bg-[#B39566] text-white">+ Add New Vendor</Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70 text-sm">ACTIVE LEADS</div>
              <Users className="w-5 h-5 text-white/50" />
            </div>
            <div className="text-4xl font-bold text-white mb-2">945</div>
            <div className="text-white/60 text-xs">
              <span className="text-green-400">↑ 35%</span> YESTERDAY (698 LEADS)
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70 text-sm">ENQUIRIES</div>
              <BarChart3 className="w-5 h-5 text-white/50" />
            </div>
            <div className="text-4xl font-bold text-white mb-2">379</div>
            <div className="text-white/60 text-xs">
              <span className="text-green-400">↑ 25%</span> YESTERDAY (292 ENQ)
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70 text-sm">COMPLETED</div>
              <DollarSign className="w-5 h-5 text-white/50" />
            </div>
            <div className="text-4xl font-bold text-white mb-2">$21K</div>
            <div className="text-white/60 text-xs">
              <span className="text-green-400">↑ 10%</span> YESTERDAY (INR 89K)
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <div className="text-white/70 text-sm">COMPLETED</div>
              <Calendar className="w-5 h-5 text-white/50" />
            </div>
            <div className="text-4xl font-bold text-white mb-2">379</div>
            <div className="text-white/60 text-xs">
              <span className="text-red-400">↓ 12%</span> YESTERDAY (292 ENQ)
            </div>
          </div>
        </div>

        {/* Recent Selections Table */}
        <div className="bg-white rounded-lg shadow-lg">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Recent Customer Selections</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  News
                </Button>
                <Button variant="outline" size="sm">
                  Distributions
                </Button>
                <Button variant="outline" size="sm">
                  Quote
                </Button>
                <Button variant="outline" size="sm">
                  Activities
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Focus person ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Service</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Custom Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Booked cost value</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600"></th>
                  </tr>
                </thead>
                <tbody>
                  {recentSelections.map((selection) => (
                    <tr key={selection.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={selection.image || "/placeholder.svg"}
                            alt={selection.customer}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <span className="font-medium">{selection.customer}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600">{selection.service}</td>
                      <td className="py-4 px-4 text-sm text-gray-600">{selection.date}</td>
                      <td className="py-4 px-4 text-sm font-medium">{selection.amount}</td>
                      <td className="py-4 px-4">
                        <Button size="sm" className="bg-[#C4A574] hover:bg-[#B39566] text-white">
                          View
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
