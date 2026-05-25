import { Link } from "react-router-dom";

function MainLayout(props) {

  return (

    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}

      <div className="w-72 bg-gray-950 text-white p-6">

        <h1 className="text-4xl font-bold text-cyan-400 mb-12">

          AI Traffic

        </h1>



        <div className="space-y-4">

          <Link
            to="/dashboard"
            className="block bg-cyan-500 p-4 rounded-2xl"
          >

            Dashboard

          </Link>



          <Link
            to="/forecast"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Forecast Analytics

          </Link>



          <Link
            to="/analytics"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Traffic Analytics

          </Link>



          <Link
            to="/alerts"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Traffic Alerts

          </Link>



          <Link
            to="/heatmap"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Heatmap Analytics

          </Link>



          <Link
            to="/prediction-history"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Prediction History

          </Link>



          <Link
            to="/model-comparison"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Model Comparison

          </Link>



          <Link
            to="/upload"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            Upload Dataset

          </Link>



          <Link
            to="/logs"
            className="block hover:bg-gray-800 p-4 rounded-2xl transition"
          >

            API Logs

          </Link>

        </div>

      </div>



      {/* Main Section */}

      <div className="flex-1">

        {/* Topbar */}

        <div className="bg-white shadow p-5 flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold text-gray-800">

              AI Traffic Forecast Dashboard

            </h1>

            <p className="text-gray-500 mt-1">

              Smart Mobility & Traffic Intelligence Platform

            </p>

          </div>



          <button className="bg-cyan-500 text-white px-6 py-3 rounded-2xl shadow">

            Admin Panel

          </button>

        </div>



        {/* Page Content */}

        <div className="p-10">

          {props.children}

        </div>

      </div>

    </div>
  );
}

export default MainLayout;