import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shira Katsman - Violin & Viola Lessons',
  description: 'Professional private violin and viola lessons with Shira Katsman',
  keywords: ['violin lessons', 'viola lessons', 'music instruction', 'private lessons'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Raleway:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-white text-dark">
        {children}
      </body>
    </html>
  )
}
