export default function AboutPage() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Image Section */}
      <div className="flex justify-center">
        <img
          src="/image.jpeg"
          alt="Construction Work"
          width={320}
          height={320}
          className="rounded-xl border-4 border-blue-500 shadow-md"
        />
      </div>

      {/* Text Section */}
      <div>
        <h2 className="text-4xl font-semibold text-blue-700 mb-6">
          About Our Company
        </h2>
        <p className="text-lg text-gray-600 leading-8">
          Since 2005, Skyline Builders has been providing innovative 
          construction solutions. From skyscrapers to housing societies, 
          our projects are known for durability, design, and sustainability.
        </p>
      </div>
    </div>
  );
}
