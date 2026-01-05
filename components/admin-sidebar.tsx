"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  FileText,
  Package,
  CalendarDays,
  Settings,
  ChevronDown,
  Users,
  ShoppingBag,
} from "lucide-react"

const navigation = [
  { name: "Package Management", href: "/admin/packages", icon: Package },
  { name: "Customer Selections", href: "/admin/selections", icon: ShoppingBag },
  { name: "Quote Manager", href: "/admin/quotes", icon: FileText },
  { name: "Vendor Management", href: "/admin/vendors", icon: Users },
  { name: "Calendar", href: "/admin/calendar", icon: CalendarDays },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-[oklch(0.18_0.02_250)] border-r border-white/10 flex flex-col">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-serif font-bold text-white">BWG</h1>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        <Link
          href="/admin/dashboard"
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 transition-colors",
            pathname === "/admin/dashboard" && "bg-white/10 text-white",
          )}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-sm font-medium">Dashboard</span>
        </Link>

        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 transition-colors",
                pathname === item.href && "bg-white/10 text-white",
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-white/70 hover:bg-white/10 transition-colors w-full">
          <Settings className="w-5 h-5" />
          <span className="text-sm font-medium">Settings</span>
          <ChevronDown className="w-4 h-4 ml-auto" />
        </button>
      </div>
    </aside>
  )
}
