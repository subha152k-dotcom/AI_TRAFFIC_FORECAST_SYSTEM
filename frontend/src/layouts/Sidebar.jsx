import {
  Link
} from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-64 bg-gray-950 text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold text-cyan-400 mb-10">
        AI Traffic
      </h1>



      <div className="flex flex-col gap-3 text-sm">

        <Link
          to="/"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Dashboard
        </Link>



        <Link
          to="/forecast"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Forecast
        </Link>



        <Link
          to="/analytics"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Analytics
        </Link>



        <Link
          to="/anomalies"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Anomaly Detection
        </Link>



        <Link
          to="/simulation"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Simulation
        </Link>



        <Link
          to="/heatmap"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Heatmap
        </Link>



        <Link
          to="/route-forecast"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Route Forecast
        </Link>



        <Link
          to="/prediction-history"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Prediction History
        </Link>



        <Link
          to="/model-comparison"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Model Comparison
        </Link>



        <Link
          to="/alerts"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Traffic Alerts
        </Link>



        <Link
          to="/upload"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Upload Dataset
        </Link>



        <Link
          to="/logs"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          API Logs
        </Link>



        <Link
          to="/peak-hours"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Peak Hour Analytics
        </Link>



        <Link
          to="/mobility"
          className="hover:bg-gray-800 p-3 rounded-xl transition"
        >
          Mobility Optimization
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;