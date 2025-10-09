import { Phone } from "lucide-react";

function Emergency() {
  return (
    <div>
      <header className="bg-red-600 text-white p-4">
        <h1 className="text-2xl font-bold">Emergency Resources</h1>
      </header>
      <main className="p-4">
        <div className="bg-white rounded-lg shadow p-4">
          <Phone className="w-8 h-8 text-red-600 mb-2" />
          <h2 className="text-xl font-bold">ASU Police</h2>
          <p className="text-2xl font-bold text-asu-maroon">480-965-3456</p>
        </div>
      </main>
    </div>
  );
}

export default Emergency;
