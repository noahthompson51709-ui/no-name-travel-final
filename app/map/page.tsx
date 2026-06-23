"use client"

import { useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PinEditor } from "@/components/map/pin-editor"
import { getPinIcon } from "@/components/map/pin-icon"
import { usePersistentState, uid } from "@/lib/storage"
import { seedPins, MAP_STYLES } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { MapPinned, Trash2 } from "lucide-react"
import type { MapPin } from "@/lib/types"

const MapView = dynamic(() => import("@/components/map/map-view").then((m) => m.MapView), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-muted/40 text-sm text-muted-foreground">
      Loading map…
    </div>
  ),
})

export default function MapPage() {
  const [pins, setPins] = usePersistentState<MapPin[]>("pins", seedPins)
  const [styleId, setStyleId] = usePersistentState<string>("map-style", "streets")
  const [editorOpen, setEditorOpen] = useState(false)
  const [draft, setDraft] = useState<MapPin | null>(null)
  const [isNew, setIsNew] = useState(false)

  const styleUrl = useMemo(
    () => MAP_STYLES.find((s) => s.id === styleId)?.url ?? MAP_STYLES[0].url,
    [styleId],
  )

  function handleMapClick(lng: number, lat: number) {
    setDraft({
      id: uid("pin"),
      lng,
      lat,
      title: "",
      note: "",
      category: "Spot",
      skin: { icon: "map-pin", color: "#e8417a" },
      createdAt: Date.now(),
    })
    setIsNew(true)
    setEditorOpen(true)
  }

  function handlePinClick(pin: MapPin) {
    setDraft(pin)
    setIsNew(false)
    setEditorOpen(true)
  }

  function handleSave(pin: MapPin) {
    setPins((prev) => {
      const exists = prev.some((p) => p.id === pin.id)
      return exists ? prev.map((p) => (p.id === pin.id ? pin : p)) : [...prev, pin]
    })
  }

  function handleDelete(id: string) {
    setPins((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6">
      <header className="mb-5 flex flex-col gap-1">
        <h1 className="text-balance font-serif text-3xl font-bold md:text-4xl">Your map</h1>
        <p className="text-pretty text-muted-foreground">
          Click anywhere on the map to drop a custom pin. Pick an icon and color skin for every spot.
        </p>
      </header>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-muted-foreground">Map skin:</span>
        {MAP_STYLES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStyleId(s.id)}
            aria-pressed={styleId === s.id}
            className={cn(
              "rounded-full border px-3 py-1 text-sm transition",
              styleId === s.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="h-[60vh] min-h-[420px] overflow-hidden rounded-2xl border lg:h-[70vh]">
          <MapView
            pins={pins}
            styleUrl={styleUrl}
            onMapClick={handleMapClick}
            onPinClick={handlePinClick}
          />
        </div>

        <aside className="rounded-2xl border bg-card">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="flex items-center gap-2">
              <MapPinned className="h-4 w-4 text-primary" />
              <h2 className="font-semibold">Saved pins</h2>
            </div>
            <Badge variant="secondary">{pins.length}</Badge>
          </div>
          <ScrollArea className="h-[50vh] lg:h-[62vh]">
            <ul className="divide-y">
              {pins.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                  No pins yet. Click the map to add one.
                </li>
              )}
              {pins.map((pin) => {
                const Icon = getPinIcon(pin.skin.icon)
                return (
                  <li key={pin.id} className="flex items-start gap-3 px-4 py-3">
                    <button
                      type="button"
                      onClick={() => handlePinClick(pin)}
                      className="flex flex-1 items-start gap-3 text-left"
                    >
                      <span
                        className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: pin.skin.color }}
                      >
                        <Icon className="h-4 w-4 text-white" strokeWidth={2.5} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{pin.title}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {pin.category}
                          {pin.note ? ` · ${pin.note}` : ""}
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${pin.title}`}
                      onClick={() => handleDelete(pin.id)}
                      className="rounded-md p-1 text-muted-foreground transition hover:bg-muted hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                )
              })}
            </ul>
          </ScrollArea>
        </aside>
      </div>

      <PinEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        draft={draft}
        isNew={isNew}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </main>
  )
}
