export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-bold mb-4">About</h4>
          <p>Excellence in education and research.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Academics</h4>
          <p>UG | PG | PhD</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Admissions</h4>
          <p>Apply Online</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <p>Patna, Bihar, India</p>
        </div>
      </div>
      <div className="text-center mt-8 text-sm">
        © 2026 NIT Patna. All Rights Reserved.
      </div>
    </footer>
  );
}