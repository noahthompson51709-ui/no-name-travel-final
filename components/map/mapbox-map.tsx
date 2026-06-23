'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MapPin, Trash2 } from 'lucide-react'
import type { Pin } from '@/lib/types'

const PIN_SKINS = [
  { id: 'red', label: 'Red', color: '#ef4444', icon: '📍' },
  { id: 'pink', label: 'Pink', color: '#ec4899', icon: '💗' },
  { id: 'yellow', label: 'Yellow', color: '#eab308', icon: '⭐' },
  { id: 'blue', label: 'Blue', color: '#3b82f6', icon: '🌊' },
  { id: 'green', label: 'Green', color: '#22c55e', icon: '🌿' },
  { id: 'purple', label: 'Purple', color: '#a855f7', icon: '🎭' },
]

const MAP_STYLES = [
  { id: 'streets', label: 'Streets' },
  { id: 'outdoors', label: 'Outdoors' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'satellite', label: 'Satellite' },
]

interface MapboxMapProps {
  pins: Pin[]
  onAddPin: (pin: Pin) => void
  onDeletePin: (id: string) => void
}

export function MapboxMap({ pins, onAddPin, onDeletePin }: MapboxMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [currentStyle, setCurrentStyle] = useState('streets')
  const [newPin, setNewPin] = useState({ name: '', skin: 'pink' })
  const [clickLngLat, setClickLngLat] = useState<[number, number] | null>(null)
  const markersRef = useRef<Map<string, mapboxgl.Marker>>(new Map())

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

  useEffect(() => {
    if (!token) return

    mapboxgl.accessToken = token

    if (map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current!,
      style: `mapbox://styles/mapbox/${currentStyle}-v12`,
      center: [-74.5, 40],
      zoom: 3,
    })

    // Handle map clicks to place pins
    map.current.on('click', (e) => {
      setClickLngLat([e.lngLat.lng, e.lngLat.lat])
      setShowDialog(true)
    })
  }, [token])

  // Update map style when it changes
  useEffect(() => {
    if (map.current) {
      map.current.setStyle(`mapbox://styles/mapbox/${currentStyle}-v12`)
    }
  }, [currentStyle])

  // Add/update markers on the map
  useEffect(() => {
    if (!map.current) return

    // Remove old markers
    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current.clear()

    // Add new markers
    pins.forEach((pin) => {
      const skin = PIN_SKINS.find((s) => s.id === pin.skin) || PIN_SKINS[0]

      // Create a custom HTML element for the marker
      const el = document.createElement('div')
      el.className = 'cursor-pointer text-2xl'
      el.innerHTML = skin.icon

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([pin.longitude, pin.latitude])
        .addTo(map.current)

      // Add popup
      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<div class="font-bold">${pin.name}</div><div class="text-sm text-gray-600">${pin.latitude.toFixed(2)}, ${pin.longitude.toFixed(2)}</div>`,
      )

      marker.setPopup(popup)

      markersRef.current.set(pin.id, marker)
    })
  }, [pins])

  const handleAddPin = () => {
    if (!newPin.name || !clickLngLat) return

    const pin: Pin = {
      id: crypto.randomUUID(),
      name: newPin.name,
      latitude: clickLngLat[1],
      longitude: clickLngLat[0],
      skin: newPin.skin as any,
      createdAt: new Date().toISOString(),
    }

    onAddPin(pin)
    setNewPin({ name: '', skin: 'pink' })
    setShowDialog(false)
    setClickLngLat(null)
  }

  if (!token) {
    return (
      <div className="flex h-screen items-center justify-center bg-muted">
        <div className="text-center">
          <MapPin className="mx-auto mb-4 size-12 text-muted-foreground" />
          <p className="text-lg font-semibold">Map not available</p>
          <p className="text-sm text-muted-foreground">
            Add NEXT_PUBLIC_MAPBOX_TOKEN to your environment
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-screen w-full">
      <div ref={mapContainer} className="h-full w-full" />

      {/* Style selector */}
      <div className="absolute right-4 top-4 z-10">
        <Select value={currentStyle} onValueChange={setCurrentStyle}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {MAP_STYLES.map((style) => (
              <SelectItem key={style.id} value={style.id}>
                {style.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Pins list */}
      <div className="absolute bottom-4 left-4 right-4 top-20 z-10 overflow-hidden md:bottom-auto md:right-4 md:top-20 md:h-96 md:w-80">
        <div className="rounded-lg border border-border bg-background/95 backdrop-blur">
          <div className="border-b border-border p-4">
            <h3 className="font-semibold">Your Pins ({pins.length})</h3>
            <p className="text-xs text-muted-foreground">Click on the map to add a pin</p>
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            {pins.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No pins yet. Click the map to create one.
              </p>
            ) : (
              <div className="space-y-2">
                {pins.map((pin) => {
                  const skin = PIN_SKINS.find((s) => s.id === pin.skin)
                  return (
                    <div
                      key={pin.id}
                      className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-accent"
                    >
                      <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-medium">{pin.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {pin.latitude.toFixed(2)}, {pin.longitude.toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">{skin?.label || 'Unknown'}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDeletePin(pin.id)}
                        className="ml-2 h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add pin dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add a new pin</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="pin-name">Destination name</Label>
              <Input
                id="pin-name"
                placeholder="e.g., Eiffel Tower, Tokyo Tower"
                value={newPin.name}
                onChange={(e) => setNewPin({ ...newPin, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="pin-skin">Pin style</Label>
              <Select value={newPin.skin} onValueChange={(skin) => setNewPin({ ...newPin, skin })}>
                <SelectTrigger id="pin-skin">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PIN_SKINS.map((skin) => (
                    <SelectItem key={skin.id} value={skin.id}>
                      {skin.icon} {skin.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {clickLngLat && (
              <p className="text-xs text-muted-foreground">
                Location: {clickLngLat[1].toFixed(2)}, {clickLngLat[0].toFixed(2)}
              </p>
            )}
            <Button onClick={handleAddPin} disabled={!newPin.name} className="w-full">
              Add Pin
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
