'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  Calendar,
  Camera,
  GraduationCap,
  Map,
  Menu,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

const links = [
  { href: '/feed', label: 'Feed', icon: Camera },
  { href: '/map', label: 'Map', icon: Map },
  { href: '/trips', label: 'Trips', icon: Calendar },
  { href: '/assistant', label: 'Assistant', icon: MessageCircle },
  { href: '/shop', label: 'Shop', icon: ShoppingBag },
  { href: '/quiz', label: 'Quiz', icon: Sparkles },
  { href: '/lessons', label: 'Lessons', icon: GraduationCap },
]

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      {/* Placeholder logo — swap with your real No Name logo */}
      <img
        src="/placeholder.svg?height=36&width=36&query=No%20Name%20travel%20logo%20mark"
        alt="No Name logo"
        className="size-9 rounded-xl border border-border bg-card object-cover"
      />
      <span className="text-3xl font-bold tracking-tight" style={{ color: '#ece441' }}>
        &quot;No Name&quot;
      </span>
    </Link>
  )
}

export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + '/')

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors',
                isActive(href)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/feed">
              <Camera className="size-4" />
              Post
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden">
                <Menu className="size-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="px-4 pt-4">Menu</SheetTitle>
              <nav className="mt-2 flex flex-col gap-1 p-2">
                {links.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      isActive(href)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-accent',
                    )}
                  >
                    <Icon className="size-5" />
                    {label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
