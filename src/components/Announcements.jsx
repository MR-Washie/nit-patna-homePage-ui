export default function Announcements() {
  const notices = [
    "UG Admission Open",
    "Semester Exam Schedule",
    "PhD Interview Notice"
  ];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl font-bold mb-6">Important Announcements</h2>
          {notices.map((notice, i) => (
            <div key={i} className="border-b py-4">
              {notice}
            </div>
          ))}
        </div>

        <div>
          <img
            src="/director.jpg"
            alt="Director"
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}