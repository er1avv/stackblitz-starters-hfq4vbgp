// app/layout.tsx
import './globals.css'

export const metadata = {
  title: 'SERA City',
  description: 'Rooted in Culture. Rising with Vision.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#f4f9f4] text-gray-800 font-sans">
        {/* Navbar */}
        <header className="flex justify-between items-center px-6 py-4 border-b border-green-200">
          <h1 className="text-2xl font-bold text-green-700">SERA City</h1>
          <nav className="space-x-4 text-sm text-gray-700">
            <a href="/" className="hover:underline">Home</a>
            <a href="/brochure" className="hover:underline">Brochure</a>
            <a href="/map" className="hover:underline">Interactive Map</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </header>

        {/* Page Content */}
        <main className="px-6 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center text-xs text-gray-500 border-t pt-4 mt-12">
          <p>&copy; 2025 SERA City. All rights reserved.</p>
          <div className="space-x-2 mt-2">
            <a href="#" className="underline">Instagram</a>
            <a href="#" className="underline">Twitter</a>
            <a href="#" className="underline">Contact</a>
          </div>
        </footer>
      </body>
    </html>
  )
}
