import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-2">Scholaria Eduzone</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Education | Creation | Exploration<br />
              Building Scholars of the Future
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/programmes" className="hover:text-white transition-colors">Programmes</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:Scholariaeduzone@gmail.com" className="hover:text-white transition-colors">
                  Scholariaeduzone@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+918921565598" className="hover:text-white transition-colors">
                  +91 89215 65598
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/scholaria_eduzone/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  @scholaria_eduzone
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@ScholariaEduzone" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Scholaria Eduzone. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
