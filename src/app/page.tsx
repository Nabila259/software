 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-900 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="tel:+1234567890" className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="mailto:info@kitchen.com" className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700">✉️</a>
      </div>

      {/* Hero Section */}
      <section id="home" className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <h1 className="text-5xl font-bold mb-4">Welcome to Modern Kitchen</h1>
        <p className="text-lg max-w-2xl mb-6">
          Delicious food, elegant kitchen designs, and modern solutions for your home.
        </p>
        <a
          href="#features"
          className="bg-white text-red-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition"
        >
          Explore Features
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Kitchen Features</h2>
          <p className="text-gray-600 mb-12">
            We create beautiful, functional, and modern kitchens for your lifestyle.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🍳 Modern Appliances</h3>
              <p>Equipped with the latest technology to make cooking easier.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🍴 Elegant Designs</h3>
              <p>Beautiful layouts that match your home and style.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🔥 Energy Efficient</h3>
              <p>Save power with eco-friendly solutions for your kitchen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            With years of experience in kitchen design and food innovation, we bring you the
            perfect blend of functionality and beauty. From modern appliances to luxury interiors,
            we cover it all.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              ⭐ <h3 className="font-semibold mt-2">High Quality</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              ⏱️ <h3 className="font-semibold mt-2">On-Time Service</h3>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-md w-64">
              🤝 <h3 className="font-semibold mt-2">Customer Support</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="text-gray-600 mb-8">Have questions about your dream kitchen? Let’s talk!</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@kitchen.com" className="text-red-600">info@kitchen.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-red-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-red-600 text-white py-3 px-6 rounded-full hover:bg-red-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Modern Kitchen. All rights reserved.</p>
        <p>📧 info@kitchen.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
