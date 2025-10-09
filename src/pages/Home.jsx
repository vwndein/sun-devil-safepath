import { useEffect } from "react";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

function Home() {
  useEffect(() => {
    // Test Firebase connection
    const testFirebase = async () => {
      try {
        const col = collection(db, "test");
        await getDocs(col);
        console.log("✅ Firebase connected successfully!");
      } catch (error) {
        console.error("❌ Firebase error:", error);
      }
    };
    testFirebase();
  }, []);

  return (
    <div>
      <header className="bg-asu-maroon text-white p-4">
        <h1 className="text-2xl font-bold">ASU Campus Safety Map</h1>
        <p className="text-sm mt-1">Stay safe on campus</p>
      </header>
      <main className="p-4">
        <p>Map will go here. Check console for Firebase connection status.</p>
      </main>
    </div>
  );
}

export default Home;
