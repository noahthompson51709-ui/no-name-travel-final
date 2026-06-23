'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { Camera, ImageUp, RefreshCw, X } from 'lucide-react'
import type { Post } from '@/lib/types'
import { currentUser } from '@/lib/mock-data'
import { uid } from '@/lib/storage'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function CaptureDialog({
  open,
  onOpenChange,
  onPost,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onPost: (post: Post) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const [photo, setPhoto] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [streaming, setStreaming] = useState(false)

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setStreaming(false)
  }, [])

  const startCamera = useCallback(async () => {
    setCameraError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setStreaming(true)
    } catch {
      setCameraError(
        'Camera unavailable. Upload a photo from your device instead.',
      )
    }
  }, [])

  // Start/stop camera with dialog lifecycle
  useEffect(() => {
    if (open && !photo) startCamera()
    return () => stopCamera()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function capture() {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    const size = Math.min(video.videoWidth, video.videoHeight) || 720
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    // center-crop to square
    const sx = (video.videoWidth - size) / 2
    const sy = (video.videoHeight - size) / 2
    ctx.drawImage(video, sx, sy, size, size, 0, 0, size, size)
    setPhoto(canvas.toDataURL('image/jpeg', 0.85))
    stopCamera()
  }

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      setPhoto(reader.result as string)
      stopCamera()
    }
    reader.readAsDataURL(file)
  }

  function retake() {
    setPhoto(null)
    startCamera()
  }

  function reset() {
    setPhoto(null)
    setCaption('')
    setLocation('')
    setCameraError(null)
    stopCamera()
  }

  function submit() {
    if (!photo) return
    onPost({
      id: uid('p'),
      author: currentUser,
      photo,
      caption: caption.trim() || undefined,
      location: location.trim() || undefined,
      createdAt: Date.now(),
      lateBy: Math.floor(Math.random() * 18),
      reactions: {},
      myReaction: null,
      comments: [],
    })
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) reset()
        onOpenChange(o)
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Capture your moment</DialogTitle>
          <DialogDescription>
            No Name is about right now — snap what is in front of you.
          </DialogDescription>
        </DialogHeader>

        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted">
          {photo ? (
            <img
              src={photo || '/placeholder.svg'}
              alt="Captured moment preview"
              className="size-full object-cover"
            />
          ) : (
            <>
              <video
                ref={videoRef}
                playsInline
                muted
                className="size-full object-cover"
              />
              {!streaming && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <Camera className="size-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {cameraError ?? 'Starting camera...'}
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={onFile}
        />

        {!photo ? (
          <div className="flex gap-2">
            <Button onClick={capture} disabled={!streaming} className="flex-1">
              <Camera className="size-4" />
              Capture
            </Button>
            <Button
              variant="outline"
              onClick={() => fileRef.current?.click()}
              className="flex-1"
            >
              <ImageUp className="size-4" />
              Upload
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="grid gap-2">
              <Label htmlFor="cap-caption">Caption (optional)</Label>
              <Input
                id="cap-caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Say something about this moment"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cap-location">Location (optional)</Label>
              <Input
                id="cap-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Lisbon, Portugal"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={retake} className="flex-1">
                <RefreshCw className="size-4" />
                Retake
              </Button>
              <Button onClick={submit} className="flex-1">
                Share moment
              </Button>
            </div>
          </div>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            reset()
            onOpenChange(false)
          }}
          className="absolute right-3 top-3 size-8 p-0"
          aria-label="Close"
        >
          <X className="size-4" />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
