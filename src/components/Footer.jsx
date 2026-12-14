import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1B3B2B] text-[#FDFBF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold tracking-tight mb-3">
              Olive &amp; Oak
            </h3>
            <p className="text-[#D8CFC2] text-sm leading-relaxed max-w-xs">
              Seasonal ingredients, wood-fired warmth, and timeless hospitality in
              the heart of the city.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-3 text-[#F5EFE6]">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm text-[#D8CFC2]">
              <li>248 Maplewood Avenue, Portland, OR 97205</li>
              <li>Phone: (503) 555-0194</li>
              <li>Email: hello@oliveandoak.com</li>
            </ul>
          </div>

          {/* Hours & Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-3 text-[#F5EFE6]">
              Opening Hours
            </h4>
            <ul className="space-y-1.5 text-sm text-[#D8CFC2] mb-4">
              <li>Tue – Thu: 11:30 AM – 9:30 PM</li>
              <li>Fri – Sat: 11:30 AM – 10:30 PM</li>
              <li>Sunday: 10:00 AM – 8:30 PM</li>
              <li>Monday: Closed</li>
            </ul>
            <div className="flex gap-4 text-sm">
              <Link to="/" className="text-[#F5EFE6] hover:underline">
                Home
              </Link>
              <Link to="/contact" className="text-[#F5EFE6] hover:underline">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2D5A43] mt-10 pt-6 text-center text-xs text-[#B8AFA2]">
          &copy; {new Date().getFullYear()} Olive &amp; Oak Artisan Kitchen. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

