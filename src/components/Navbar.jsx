import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex gap-6 justify-center">
      <Link to="/" className="text-green-600 font-semibold hover:underline">Home</Link>
      <Link to="/log" className="text-green-600 font-semibold hover:underline">Log Activity</Link>
      <Link to="/leaderboard" className="text-green-600 font-semibold hover:underline">Leaderboard</Link>
    </nav>
  )
}
