"use client"

import { useEffect, useState } from "react"
import type { DateRange } from "react-day-picker"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { uid } from "@/lib/storage"
import type { Trip } from "@/lib/types"

const TRIP_COLORS = ["#e8417a", "#f4c01f", "#ef6c3b", "#3aa6a0", "#6c5ce7"]

interface TripDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Trip | null
  onSave: (trip: Trip) => void
}

function toISO(d: Date) {
  return d.toISOString().slice(0, 10)
}

export function TripDialog({ open, onOpenChange, editing, onSave }: TripDialogProps) {
  const [destination, setDestination] = useState("")
  const [country, setCountry] = useState("")
  const [notes, setNotes] = useState("")
  const [color, setColor] = useState(TRIP_COLORS[0])
  const [range, setRange] = useState<DateRange | undefined>()

  useEffect(() => {
    if (open) {
      if (editing) {
        setDestination(editing.destination)
        setCountry(editing.country)
        setNotes(editing.notes ?? "")
        setColor(editing.color)
        setRange({ from: new Date(editing.startDate), to: new Date(editing.endDate) })
      } else {
        setDestination("")
        setCountry("")
        setNotes("")
        setColor(TRIP_COLORS[0])
        setRange(undefined)
      }
    }
  }, [open, editing])

  const canSave = destination.trim() && range?.from && range?.to

  function handleSave() {
    if (!range?.from || !range?.to) return
    onSave({
      id: editing?.id ?? uid("trip"),
      destination: destination.trim(),
      country: country.trim(),
      startDate: toISO(range.from),
      endDate: toISO(range.to),
      notes: notes.trim(),
      color,
      createdAt: editing?.createdAt ?? Date.now(),
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editing ? "Edit trip" : "Plan a new trip"}</DialogTitle>
          <DialogDescription>
            Choose where you&apos;re headed and select your travel dates on the calendar.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="trip-dest">Destination</Label>
              <Input
                id="trip-dest"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Lisbon"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="trip-country">Country</Label>
              <Input
                id="trip-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Portugal"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Travel dates</Label>
            <div className="flex justify-center rounded-xl border p-2">
              <Calendar
                mode="range"
                selected={range}
                onSelect={setRange}
                numberOfMonths={1}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="trip-notes">Notes</Label>
            <Textarea
              id="trip-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Things to do, places to eat..."
              rows={2}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Color</Label>
            <div className="flex gap-2">
              {TRIP_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Color ${c}`}
                  aria-pressed={color === c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "h-8 w-8 rounded-full border-2 transition",
                    color === c ? "border-foreground scale-110" : "border-transparent",
                  )}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!canSave}>
            {editing ? "Save changes" : "Add trip"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
