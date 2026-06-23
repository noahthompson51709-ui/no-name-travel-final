"use client"

import { useState, useEffect } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { PIN_ICONS, PIN_COLORS } from "@/lib/mock-data"
import { getPinIcon } from "@/components/map/pin-icon"
import type { MapPin } from "@/lib/types"

interface PinEditorProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  draft: MapPin | null
  isNew: boolean
  onSave: (pin: MapPin) => void
  onDelete?: (id: string) => void
}

export function PinEditor({ open, onOpenChange, draft, isNew, onSave, onDelete }: PinEditorProps) {
  const [title, setTitle] = useState("")
  const [note, setNote] = useState("")
  const [category, setCategory] = useState("")
  const [icon, setIcon] = useState<string>(PIN_ICONS[0].key)
  const [color, setColor] = useState<string>(PIN_COLORS[0].value)

  useEffect(() => {
    if (draft) {
      setTitle(draft.title ?? "")
      setNote(draft.note ?? "")
      setCategory(draft.category ?? "")
      setIcon(draft.skin?.icon ?? PIN_ICONS[0].key)
      setColor(draft.skin?.color ?? PIN_COLORS[0].value)
    }
  }, [draft])

  if (!draft) return null

  function handleSave() {
    if (!draft) return
    onSave({
      ...draft,
      title: title.trim() || "Untitled pin",
      note: note.trim(),
      category: category.trim() || "Spot",
      skin: { icon, color },
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isNew ? "Drop a new pin" : "Edit pin"}</DialogTitle>
          <DialogDescription>
            Customize the look of your pin and add a note about this spot.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="pin-title">Title</Label>
            <Input
              id="pin-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Sunset viewpoint"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="pin-category">Category</Label>
            <Input
              id="pin-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Viewpoint, Food, Beach..."
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="pin-note">Note</Label>
            <Textarea
              id="pin-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Best at golden hour, bring a jacket..."
              rows={3}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label>Skin — icon</Label>
            <div className="flex flex-wrap gap-2">
              {PIN_ICONS.map((opt) => {
                const Icon = getPinIcon(opt.key)
                const active = icon === opt.key
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setIcon(opt.key)}
                    aria-label={opt.label}
                    aria-pressed={active}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl border-2 transition",
                      active ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted",
                    )}
                  >
                    <Icon className="h-5 w-5 text-foreground" />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Skin — color</Label>
            <div className="flex flex-wrap gap-2">
              {PIN_COLORS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setColor(opt.value)}
                  aria-label={opt.label}
                  aria-pressed={color === opt.value}
                  className={cn(
                    "h-9 w-9 rounded-full border-2 transition",
                    color === opt.value ? "border-foreground scale-110" : "border-transparent",
                  )}
                  style={{ backgroundColor: opt.value }}
                />
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-2">
          {!isNew && onDelete && (
            <Button
              variant="outline"
              className="mr-auto text-destructive"
              onClick={() => {
                onDelete(draft.id)
                onOpenChange(false)
              }}
            >
              Delete
            </Button>
          )}
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save pin</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
