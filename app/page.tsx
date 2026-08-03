export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold">Auto Flow</h1>
      <p className="text-lg text-gray-500">
        Control customers, vehicles and work orders in one place.
      </p>
      <button className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 mt-5">
        Get Started
      </button>
    </div>
  );
}
