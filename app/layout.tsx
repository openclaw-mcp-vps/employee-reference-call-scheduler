import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RefCheck Pro — Automate Reference Check Scheduling for HR',
  description: 'Automatically schedule and conduct reference calls with standardized questions, AI transcription, and PDF reports. Built for HR teams and recruiting agencies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fdf0c56f-85ee-444c-a250-4f79a0352221"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
