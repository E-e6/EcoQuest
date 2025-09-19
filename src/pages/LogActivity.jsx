export default function LogActivity() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-100">
      <h1 className="text-4xl font-bold mb-6 text-green-800">📝 Log Your Activity</h1>
      <form className="bg-white p-6 rounded-xl shadow-lg w-96 flex flex-col gap-4">
        <label>
          Activity:
          <input type="text" placeholder="e.g., Bike to school" className="border p-2 w-full rounded"/>
        </label>
        <label>
          CO₂ Estimated (kg):
          <input type="number" placeholder="e.g., 2.5" className="border p-2 w-full rounded"/>
        </label>
        <button className="mt-4 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Log Activity
        </button>
      </form>
    </div>
  )
}
