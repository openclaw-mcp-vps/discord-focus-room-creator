import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Focus Room Creator — Pomodoro Voice Channels',
  description: 'Create temporary focus rooms with Pomodoro timers in Discord. Auto-deletes when done. Perfect for remote teams and productivity communities.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f300444-4812-416e-8e8b-20c496a3d447"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
