export default function Leaderboard() {
  const users = [
    { name: 'Alice', points: 120 },
    { name: 'Bob', points: 95 },
    { name: 'Charlie', points: 80 },
  ];
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
      <h1 className="text-4xl font-bold mb-6 text-blue-800">🏆 Leaderboard</h1>
      <ul className="bg-white p-6 rounded-xl shadow-lg w-80 flex flex-col gap-3">
        {users.map((user, i) => (
          <li key={i} className="flex justify-between border-b py-2">
            <span>{user.name}</span>
            <span>{user.points} pts</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
