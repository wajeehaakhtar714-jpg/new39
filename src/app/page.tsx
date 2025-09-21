
export default function Home() {
  return (
    <div className="space-y-6 text-center">
      <h2 className="text-2xl font-bold">Welcome to Home Page</h2>
      <div className="flex justify-center gap-4">
        <img src="/home1.jpg" alt="Home 1" className="w-64 rounded-xl shadow" />
        <img src="/home2.jpg" alt="Home 2" className="w-64 rounded-xl shadow" />
      </div>
    </div>
  );
}