export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 text-white">
      <h1 className="text-5xl font-bold mb-6">🌱 EcoQuest</h1>
      <p className="text-lg max-w-xl text-center">
        Turn sustainability into a game! Log your daily activities,
        reduce your carbon footprint, and climb the leaderboard.
      </p>
      <a href="/log" className="mt-8 px-6 py-3 bg-white text-green-600 font-semibold rounded-xl shadow-lg hover:bg-green-100 transition">
        Get Started
      </a>
    </div>
  )
}
