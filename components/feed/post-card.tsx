'use client'

import { useState } from 'react'
import { Clock, MapPin, Send } from 'lucide-react'
import type { Post } from '@/lib/types'
import { currentUser, reactionEmojis } from '@/lib/mock-data'
import { uid } from '@/lib/storage'
import { cn } from '@/lib/utils'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

function timeAgo(ts: number) {
  const diff = Math.round((Date.now() - ts) / 60000)
  if (diff < 1) return 'just now'
  if (diff < 60) return `${diff}m ago`
  const h = Math.round(diff / 60)
  if (h < 24) return `${h}h ago`
  return `${Math.round(h / 24)}d ago`
}

export function PostCard({
  post,
  onChange,
}: {
  post: Post
  onChange: (next: Post) => void
}) {
  const [commentText, setCommentText] = useState('')
  const [showComments, setShowComments] = useState(false)

  function toggleReaction(key: string) {
    const reactions = { ...post.reactions }
    let myReaction = post.myReaction ?? null
    if (myReaction === key) {
      reactions[key] = Math.max(0, (reactions[key] ?? 1) - 1)
      myReaction = null
    } else {
      if (myReaction) reactions[myReaction] = Math.max(0, (reactions[myReaction] ?? 1) - 1)
      reactions[key] = (reactions[key] ?? 0) + 1
      myReaction = key
    }
    onChange({ ...post, reactions, myReaction })
  }

  function addComment() {
    const text = commentText.trim()
    if (!text) return
    onChange({
      ...post,
      comments: [
        ...post.comments,
        { id: uid('c'), author: currentUser, text, createdAt: Date.now() },
      ],
    })
    setCommentText('')
    setShowComments(true)
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center gap-3 p-4">
        <Avatar className="size-10 border border-border">
          <AvatarImage src={post.author.avatar} alt={post.author.name} />
          <AvatarFallback>{post.author.name[0]}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{post.author.name}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {post.location && (
              <span className="flex items-center gap-1">
                <MapPin className="size-3" />
                {post.location}
              </span>
            )}
            <span>· {timeAgo(post.createdAt)}</span>
          </div>
        </div>
        {!!post.lateBy && post.lateBy > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
            <Clock className="size-3" />
            {post.lateBy}m late
          </span>
        )}
      </div>

      <img
        src={post.photo || '/placeholder.svg'}
        alt={post.caption || `Moment by ${post.author.name}`}
        className="aspect-square w-full bg-muted object-cover"
      />

      <div className="flex flex-col gap-3 p-4">
        {post.caption && (
          <p className="text-sm leading-relaxed">
            <span className="font-semibold">{post.author.handle}</span>{' '}
            {post.caption}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(reactionEmojis).map(([key, emoji]) => {
            const count = post.reactions[key] ?? 0
            const active = post.myReaction === key
            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleReaction(key)}
                className={cn(
                  'flex items-center gap-1 rounded-full border px-2.5 py-1 text-sm transition-colors',
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:bg-accent',
                )}
                aria-pressed={active}
                aria-label={`React ${key}`}
              >
                <span aria-hidden>{emoji}</span>
                {count > 0 && <span className="text-xs font-medium">{count}</span>}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowComments((s) => !s)}
          className="w-fit text-left text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          {post.comments.length > 0
            ? `View ${post.comments.length} comment${post.comments.length > 1 ? 's' : ''}`
            : 'Be the first to comment'}
        </button>

        {showComments && post.comments.length > 0 && (
          <ul className="flex flex-col gap-2">
            {post.comments.map((c) => (
              <li key={c.id} className="text-sm leading-relaxed">
                <span className="font-semibold">{c.author.handle}</span>{' '}
                {c.text}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-2">
          <Input
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addComment()}
            placeholder="Add a comment..."
            className="h-9"
            aria-label="Add a comment"
          />
          <Button
            size="icon"
            variant="secondary"
            className="size-9 shrink-0"
            onClick={addComment}
            aria-label="Send comment"
          >
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
