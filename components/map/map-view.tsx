"use client"

import { useEffect, useRef, useState } from "react"
import { createRoot, type Root } from "react-dom/client"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"
import { getPinIcon } from "@/components/map/pin-icon"
import type { MapPin } from "@/lib/types"

interface MapViewProps {
  pins: MapPin[]
  styleUrl: string
  onMapClick: (lng: number, lat: number) => void
  onPinClick: (pin: MapPin) => void
}

function MarkerGlyph({ pin }: { pin: MapPin }) {
  const Icon = getPinIcon(pin.skin.icon)
  return (
    <div
      style={{
        backgroundColor: pin.skin.color,
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: "2px solid white",
        boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: "translateY(-4px)",
      }}
      role="img"
      aria-label={pin.title}
    >
      <Icon style={{ width: 16, height: 16, color: "white" }} strokeWidth={2.5} />
    </div>
  )
}

export function MapView({ pins, styleUrl, onMapClick, onPinClick }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<Map<string, { marker: mapboxgl.Marker; root: Root }>>(new Map())
  const clickHandlerRef = useRef(onMapClick)
  const pinClickRef = useRef(onPinClick)
  const [ready, setReady] = useState(false)
  const [tokenMissing, setTokenMissing] = useState(false)

  clickHandlerRef.current = onMapClick
  pinClickRef.current = onPinClick

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN
    if (!token) {
      setTokenMissing(true)
      return
    }
    if (!containerRef.current || mapRef.current) return

    mapboxgl.accessToken = token

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: styleUrl,
      center: [10, 30],
      zoom: 1.4,
    })

    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right")
    map.on("load", () => setReady(true))
    map.on("click", (e) => {
      clickHandlerRef.current(e.lngLat.lng, e.lngLat.lat)
    })

    mapRef.current = map

    return () => {
      markersRef.current.forEach(({ marker, root }) => {
        marker.remove()
        queueMicrotask(() => root.unmount())
      })
      markersRef.current.clear()
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (mapRef.current && ready) {
      mapRef.current.setStyle(styleUrl)
    }
  }, [styleUrl, ready])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !ready) return
    const existing = markersRef.current
    const nextIds = new Set(pins.map((p) => p.id))

    existing.forEach((entry, id) => {
      if (!nextIds.has(id)) {
        entry.marker.remove()
        const root = entry.root
        queueMicrotask(() => root.unmount())
        existing.delete(id)
      }
    })

    for (const pin of pins) {
      const current = existing.get(pin.id)
      if (current) {
        current.marker.setLngLat([pin.lng, pin.lat])
        current.root.render(<MarkerGlyph pin={pin} />)
      } else {
        const el = document.createElement("div")
        el.style.cursor = "pointer"
        el.addEventListener("click", (ev) => {
          ev.stopPropagation()
          pinClickRef.current(pin)
        })
        const root = createRoot(el)
        root.render(<MarkerGlyph pin={pin} />)
        const marker = new mapboxgl.Marker({ element: el, anchor: "bottom" })
          .setLngLat([pin.lng, pin.lat])
          .addTo(map)
        existing.set(pin.id, { marker, root })
      }
    }
  }, [pins, ready])

  if (tokenMissing) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed bg-muted/40 p-8 text-center">
        <div className="max-w-md">
          <h3 className="text-lg font-semibold">Add your Mapbox token to load the map</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Set the <code className="rounded bg-muted px-1.5 py-0.5">NEXT_PUBLIC_MAPBOX_TOKEN</code>{" "}
            environment variable with your public token from{" "}
            <a href="https://account.mapbox.com" className="text-primary underline" target="_blank" rel="noreferrer">
              account.mapbox.com
            </a>
            . Tokens start with <code className="rounded bg-muted px-1.5 py-0.5">pk.</code>
          </p>
        </div>
      </div>
    )
  }

  return <div ref={containerRef} className="h-full w-full rounded-2xl" />
}
