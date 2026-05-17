'use client'

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold font-display mb-4">🎻 Shira Katsman</h3>
            <p className="text-gray-300">Professional violin and viola lessons for all ages and skill levels.</p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-secondary transition">About</a></li>
              <li><a href="#lessons" className="hover:text-secondary transition">Lessons</a></li>
              <li><a href="#contact" className="hover:text-secondary transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="text-gray-300">Email: shira@example.com</p>
            <p className="text-gray-300">Phone: (123) 456-7890</p>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Shira Katsman Violin & Viola Lessons. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
