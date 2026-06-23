export type User = {
  id: string
  name: string
  handle: string
  avatar: string
}

export type Comment = {
  id: string
  author: User
  text: string
  createdAt: number
}

// BeReal-style in-the-moment photo post (photo required)
export type Post = {
  id: string
  author: User
  photo: string
  caption?: string
  location?: string
  createdAt: number
  lateBy?: number // minutes posted after the daily prompt
  reactions: Record<string, number> // emoji-name -> count, e.g. { fire: 3 }
  myReaction?: string | null
  comments: Comment[]
}

export type PinSkin = {
  icon: string // lucide icon key
  color: string // hex color
}

export type MapPin = {
  id: string
  lng: number
  lat: number
  title: string
  note?: string
  category: string
  skin: PinSkin
  createdAt: number
}

export type Trip = {
  id: string
  destination: string
  country: string
  startDate: string // ISO date (yyyy-mm-dd)
  endDate: string
  notes?: string
  color: string
  createdAt: number
}

export type EssentialProduct = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

export type VacationPackage = {
  id: string
  title: string
  destination: string
  country: string
  image: string
  nights: number
  price: number
  rating: number
  includes: string[]
}

export type CartItem = {
  id: string
  kind: 'essential' | 'package'
  name: string
  price: number
  image: string
  qty: number
  meta?: string
}

export type QuizQuestion = {
  id: string
  question: string
  answers: { text: string; persona: string }[]
}

export type Destination = {
  id: string
  city: string
  country: string
  language: string
  flag: string
  image: string
}
