export default function Research() {
  const items = [
    "AI Robotics Lab",
    "Renewable Energy Project",
    "Patent Achievements"
  ];

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Research & Innovation
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i}
              className="bg-gray-100 p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg mb-4">{item}</h3>
              <button className="text-blue-600 font-medium">
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}