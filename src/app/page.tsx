export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Text Section */}
      <div>
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          Welcome to Skyline Builders
        </h1>
        <p className="text-lg text-gray-600 leading-8">
          Skyline Builders is a trusted name in modern architecture and 
          construction. We design and build high-quality residential and 
          commercial projects that redefine urban living.
        </p>
      </div>

      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/img.jpeg"
          alt="Modern Building"
          width={320}
          height={320}
          className="rounded-xl border-4 border-gray-400 shadow-lg"
        />
      </div>
    </div>
  );
}
