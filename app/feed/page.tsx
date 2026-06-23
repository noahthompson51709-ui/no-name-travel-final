'use client'

import { useState } from 'react'
import { Camera, Zap } from 'lucide-react'
import type { Post } from '@/lib/types'
import { seedPosts } from '@/lib/mock-data'
import { usePersistentState } from '@/lib/storage'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { CaptureDialog } from '@/components/feed/capture-dialog'
import { PostCard } from '@/components/feed/post-card'

export default function FeedPage() {
  const [posts, setPosts, hydrated] = usePersistentState<Post[]>(
    'posts',
    seedPosts,
  )
  const [captureOpen, setCaptureOpen] = useState(false)

  const postedToday = posts.some(
    (p) => p.author.id === 'me' && Date.now() - p.createdAt < 24 * 60 * 60 * 1000,
  )

  function handlePost(post: Post) {
    setPosts((prev) => [post, ...prev])
    toast.success('Moment shared with your friends')
  }

  function updatePost(next: Post) {
    setPosts((prev) => prev.map((p) => (p.id === next.id ? next : p)))
  }

  return (
    <main className="mx-auto w-full max-w-xl px-4 pb-24 pt-6">
      {/* Daily prompt */}
      <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-border bg-secondary/60 p-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <Zap className="size-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">
              {postedToday ? 'You posted today' : 'Time to post your moment'}
            </p>
            <p className="text-xs text-muted-foreground">
              {postedToday
                ? 'Come back tomorrow for the next prompt'
                : 'Snap what you are doing right now'}
            </p>
          </div>
        </div>
        <Button onClick={() => setCaptureOpen(true)} disabled={postedToday}>
          <Camera className="size-4" />
          Post
        </Button>
      </div>

      <h1 className="sr-only">Your feed</h1>

      <div className="flex flex-col gap-6">
        {hydrated &&
          posts.map((post) => (
            <PostCard key={post.id} post={post} onChange={updatePost} />
          ))}
      </div>

      <CaptureDialog
        open={captureOpen}
        onOpenChange={setCaptureOpen}
        onPost={handlePost}
      />
    </main>
  )
}
