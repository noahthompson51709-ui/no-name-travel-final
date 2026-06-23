import Link from 'next/link'
import {
  Calendar,
  Camera,
  GraduationCap,
  Map,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const features = [
  {
    href: '/feed',
    title: 'In-the-moment feed',
    desc: 'Snap where you are, right now. No staged shots, just real travel moments.',
    icon: Camera,
  },
  {
    href: '/map',
    title: 'Your map, your pins',
    desc: 'Drop custom pins with your own icons and colors. Build a map only you could make.',
    icon: Map,
  },
  {
    href: '/trips',
    title: 'Plan every trip',
    desc: 'A calendar built for travelers. Block out dates, destinations, and notes.',
    icon: Calendar,
  },
  {
    href: '/assistant',
    title: 'AI travel guide',
    desc: 'Ask anything — itineraries, hidden gems, what to pack. Always on, always local.',
    icon: MessageCircle,
  },
  {
    href: '/shop',
    title: 'Essentials & packages',
    desc: 'Gear up with No Name essentials, or book a ready-made vacation package.',
    icon: ShoppingBag,
  },
  {
    href: '/quiz',
    title: 'What kind of traveler?',
    desc: 'Take the pop quiz and find your travel persona in under a minute.',
    icon: Sparkles,
  },
  {
    href: '/lessons',
    title: 'Speak the language',
    desc: 'Learn the key phrases for wherever you are headed, generated on demand.',
    icon: GraduationCap,
  },
]

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20">
      {/* Hero */}
      <section className="grid items-center gap-8 py-12 md:grid-cols-2 md:py-20">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
            <Sparkles className="size-4" />
            One app for the whole journey
          </span>
          <h1 className="text-pretty text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Travel out loud with{' '}
            <span className="text-primary">No Name</span>.
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Share real moments, map your favorite spots, plan trips, learn the
            language, and shop the essentials — all in one playful place.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/feed">
                <Camera className="size-4" />
                Open the feed
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/map">
                <Map className="size-4" />
                Explore the map
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <img
            src="/placeholder.svg?height=520&width=560&query=vibrant%20pink%20and%20yellow%20travel%20collage%20friends%20exploring"
            alt="Travelers exploring the world together"
            className="aspect-[7/6] w-full rounded-3xl border border-border object-cover shadow-sm"
          />
          <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-sm sm:block">
            <p className="text-sm font-semibold">12,480 moments</p>
            <p className="text-xs text-muted-foreground">shared this week</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <h2 className="mb-6 text-2xl font-bold tracking-tight">
          Everything for the trip
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ href, title, desc, icon: Icon }) => (
            <Link key={href} href={href} className="group">
              <Card className="h-full gap-3 p-6 transition-all group-hover:-translate-y-1 group-hover:border-primary group-hover:shadow-md">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {desc}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
