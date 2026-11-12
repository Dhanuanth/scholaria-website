export const metadata = {
  title: 'Contact | Scholaria Eduzone',
}

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Get in Touch</h1>
        <p className="text-gray-500 max-w-md">
          Have a question about our programmes? We'd love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ background: 'var(--brand)' }}>
              ✉️
            </div>
            <div>
              <p className="font-semibold text-gray-800">Email</p>
              <a href="mailto:Scholariaeduzone@gmail.com" className="text-gray-500 hover:text-gray-800 transition-colors">
                Scholariaeduzone@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ background: 'var(--brand)' }}>
              📞
            </div>
            <div>
              <p className="font-semibold text-gray-800">Phone</p>
              <a href="tel:+918921565598" className="text-gray-500 hover:text-gray-800 transition-colors">
                +91 89215 65598
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ background: 'var(--brand)' }}>
              📸
            </div>
            <div>
              <p className="font-semibold text-gray-800">Instagram</p>
              <a
                href="https://www.instagram.com/scholaria_eduzone/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-800 transition-colors"
              >
                @scholaria_eduzone
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white" style={{ background: 'var(--brand)' }}>
              ▶️
            </div>
            <div>
              <p className="font-semibold text-gray-800">YouTube</p>
              <a
                href="https://www.youtube.com/@ScholariaEduzone"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-800 transition-colors"
              >
                @ScholariaEduzone
              </a>
            </div>
          </div>
        </div>

        {/* Simple message card */}
        <div className="rounded-2xl p-8 border border-gray-100 bg-gray-50">
          <h2 className="font-bold text-gray-800 text-lg mb-2">Reach us directly</h2>
          <p className="text-gray-500 text-sm mb-6">
            For programme enquiries, registrations, or collaborations — drop us a message on Instagram
            or give us a call. We respond quickly!
          </p>
          <a
            href="https://www.instagram.com/scholaria_eduzone/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
            style={{ background: 'var(--brand)' }}
          >
            Message on Instagram
          </a>
        </div>
      </div>
    </div>
  )
}
