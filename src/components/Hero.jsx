export default function Hero() {
  return (
    <section className="h-screen bg-[url('/campus.webp')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex flex-col justify-center text-white">
        <h1 className="text-5xl font-bold mb-4">
          Excellence in Technology & Innovation Since 1886
        </h1>
        <p className="mb-6 text-lg">
          Empowering future engineers and leaders.
        </p>
        <div className="flex gap-4">
          <button className="bg-yellow-500 px-6 py-3 rounded-lg">
            Apply Now
          </button>
          <button className="border border-white px-6 py-3 rounded-lg">
            Explore Programs
          </button>
        </div>

        <div className="flex gap-6 mt-10">
          <StatCard number="6000+" label="Students" />
          <StatCard number="300+" label="Faculty" />
          <StatCard number="120+" label="Recruiters" />
        </div>
      </div>
    </section>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="bg-blue-900 p-6 rounded-xl shadow-lg">
      <h3 className="text-2xl font-bold">{number}</h3>
      <p>{label}</p>
    </div>
  );
}