export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Auto Flow</h1>
      <p className="text-lg text-gray-500">
        Control customers, vehicles and work orders in one place.
      </p>
      <button className="bg-primary text-white p-2 rounded-md hover:scale-105 transition-all duration-300 mt-5 cursor-pointer">
        Get Started
      </button>
    </div>
  );
}
