import DataTable from "./components/DataTable";
import { mockData } from "./components/data/mockData";

const App = () => {
  return (
    // ✅ FULL viewport background
    <div className="min-h-screen w-full bg-gray-100">
      
      {/* ✅ Centered content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Student Data Table
        </h2>

        <DataTable data={mockData} />
      </div>
    </div>
  );
};

export default App;
