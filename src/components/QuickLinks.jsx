export default function QuickLinks() {
  const links = [
    "Admissions",
    "Academic Calendar",
    "Notices",
    "Placements",
    "Research",
    "Departments"
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
        {links.map((item, index) => (
          <div key={index}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition cursor-pointer">
            <h3 className="font-semibold text-lg">{item}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}