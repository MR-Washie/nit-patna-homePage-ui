export default function Departments() {
  const depts = [
    "Computer Science",
    "Mechanical Engineering",
    "Electrical Engineering",
    "Civil Engineering"
  ];

  return (
    <section className="py-20 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Our Departments
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {depts.map((dept, i) => (
            <div key={i}
              className="bg-white text-black p-6 rounded-xl shadow hover:scale-105 transition ">
              {dept}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}