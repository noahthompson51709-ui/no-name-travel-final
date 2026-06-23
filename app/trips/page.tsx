"use client"

import { useMemo, useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { TripDialog } from "@/components/trips/trip-dialog"
import { usePersistentState } from "@/lib/storage"
import { seedTrips } from "@/lib/mock-data"
import { differenceInCalendarDays, eachDayOfInterval, format, parseISO } from "date-fns"
import { CalendarPlus, MapPin, Pencil, Trash2 } from "lucide-react"
import type { Trip } from "@/lib/types"

export default function TripsPage() {
  const [trips, setTrips] = usePersistentState<Trip[]>("trips", seedTrips)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Trip | null>(null)
  const [month, setMonth] = useState<Date>(new Date())

  const tripDays = useMemo(() => {
    const map = new Map<string, string>()
    for (const t of trips) {
      try {
        const days = eachDayOfInterval({ start: parseISO(t.startDate), end: parseISO(t.endDate) })
        for (const d of days) map.set(format(d, "yyyy-MM-dd"), t.color)
      } catch {
        // skip invalid ranges
      }
    }
    return map
  }, [trips])

  const modifiers = useMemo(
    () => ({ trip: (date: Date) => tripDays.has(format(date, "yyyy-MM-dd")) }),
    [tripDays],
  )

  const sortedTrips = useMemo(
    () => [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate)),
    [trips],
  )

  function handleSave(trip: Trip) {
    setTrips((prev) => {
      const exists = prev.some((t) => t.id === trip.id)
      return exists ? prev.map((t) => (t.id === trip.id ? trip : t)) : [...prev, trip]
    })
  }

  function handleDelete(id: string) {
    setTrips((prev) => prev.filter((t) => t.id !== id))
  }

  function openNew() {
    setEditing(null)
    setOpen(true)
  }

  function openEdit(trip: Trip) {
    setEditing(trip)
    setOpen(true)
  }

  function countdown(trip: Trip) {
    const days = differenceInCalendarDays(parseISO(trip.startDate), new Date())
    if (days > 0) return `in ${days} day${days === 1 ? "" : "s"}`
    const end = differenceInCalendarDays(parseISO(trip.endDate), new Date())
    if (end >= 0) return "happening now"
    return "completed"
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-balance font-serif text-3xl font-bold md:text-4xl">Trip planner</h1>
          <p className="text-pretty text-muted-foreground">
            Map out your travel dates and keep every adventure in one calendar.
          </p>
        </div>
        <Button onClick={openNew} className="gap-2">
          <CalendarPlus className="h-4 w-4" />
          Plan a trip
        </Button>
      </header>

      <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
        <Card className="p-4">
          <Calendar
            mode="single"
            month={month}
            onMonthChange={setMonth}
            modifiers={modifiers}
            modifiersClassNames={{
              trip: "bg-accent font-bold text-accent-foreground rounded-md",
            }}
          />
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Dots mark days you&apos;ll be traveling.
          </p>
        </Card>

        <section className="flex flex-col gap-3">
          <h2 className="font-serif text-xl font-semibold">Your trips</h2>
          {sortedTrips.length === 0 && (
            <Card className="p-8 text-center text-sm text-muted-foreground">
              No trips yet. Click &ldquo;Plan a trip&rdquo; to get started.
            </Card>
          )}
          {sortedTrips.map((trip) => (
            <Card key={trip.id} className="flex items-center gap-4 p-4">
              <span
                className="h-12 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: trip.color }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">{trip.destination}</h3>
                  {trip.country && (
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {trip.country}
                    </span>
                  )}
                  <Badge variant="secondary" className="ml-auto capitalize">
                    {countdown(trip)}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {format(parseISO(trip.startDate), "MMM d")} –{" "}
                  {format(parseISO(trip.endDate), "MMM d, yyyy")}
                </p>
                {trip.notes && <p className="mt-1 truncate text-sm">{trip.notes}</p>}
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button
                  type="button"
                  aria-label="Edit trip"
                  onClick={() => openEdit(trip)}
                  className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Delete trip"
                  onClick={() => handleDelete(trip.id)}
                  className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </section>
      </div>

      <TripDialog open={open} onOpenChange={setOpen} editing={editing} onSave={handleSave} />
    </main>
  )
}
