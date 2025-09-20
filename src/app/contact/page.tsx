export default function Contact() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Text Section */}
      <div>
        <h1 className="text-4xl font-bold text-green-800 mb-6">
          Contact Skyline Builders
        </h1>
        <p className="text-lg text-gray-600 leading-8">
          Let’s build your dream project together.  
          <br />
          📍 Address: 123 Main Boulevard, City  
          <br />
          📞 Phone: +92 300 1234567  
          <br />
          📧 Email: info@skylinebuilders.com  
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/imag.jpeg"
          alt="Office Building"
          width={320}
          height={320}
          className="rounded-xl border-4 border-green-500 shadow-lg"
        />
      </div>
    </div>
  );
}
