import Dashboard from "../components/Dashboard";

export default function Home() {
  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
        Real-Time Hospital Dashboard
      </h1>
      <Dashboard />
    </>
  );
}
