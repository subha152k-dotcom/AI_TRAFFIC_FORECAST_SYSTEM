import MainLayout from "../layouts/MainLayout";

import {
  LineChart,
  Line,
  XAxis,
 YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function DashboardPage() {

  const trafficData = [

    {
      time: "6 AM",
      traffic: 400
    },

    {
      time: "9 AM",
      traffic: 1200
    },

    {
      time: "12 PM",
      traffic: 900
    },

    {
      time: "3 PM",
      traffic: 1400
    },

    {
      time: "6 PM",
      traffic: 1800
    },

    {
      time: "9 PM",
      traffic: 700
    }

  ];



  return (

    <MainLayout>

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">

            Welcome Back Admin

          </h1>

          <p className="text-gray-500 mt-2">

            Real-time AI traffic forecasting and analytics

          </p>

        </div>



        <button className="bg-cyan-500 text-white px-6 py-3 rounded-2xl shadow">

          Generate Report

        </button>

      </div>



      {/* Top Cards */}

      <div className="grid grid-cols-4 gap-6 mt-10">

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-lg">

            Total Routes

          </h2>

          <p className="text-4xl font-bold text-cyan-500 mt-4">

            24

          </p>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-lg">

            Forecast Reports

          </h2>

          <p className="text-4xl font-bold text-green-500 mt-4">

            128

          </p>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-lg">

            Active Alerts

          </h2>

          <p className="text-4xl font-bold text-red-500 mt-4">

            12

          </p>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500 text-lg">

            AI Accuracy

          </h2>

          <p className="text-4xl font-bold text-purple-500 mt-4">

            96%

          </p>

        </div>

      </div>



      {/* Graph Section */}

      <div className="bg-white p-6 rounded-2xl shadow mt-10">

        <h2 className="text-2xl font-bold text-gray-800 mb-6">

          Traffic Forecast Analytics

        </h2>



        <div className="h-96">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={trafficData}>

              <XAxis dataKey="time" />

              <YAxis />

              <Tooltip />



              <Line
                type="monotone"
                dataKey="traffic"
                stroke="#06b6d4"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>



      {/* Bottom Section */}

      <div className="grid grid-cols-2 gap-6 mt-10">

        {/* Alerts */}

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">

            Traffic Alerts

          </h2>



          <div className="space-y-4">

            <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded-xl">

              High congestion expected on Route R002

            </div>



            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-xl">

              Heavy traffic expected during peak hours

            </div>



            <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-xl">

              Weather impact simulation active

            </div>

          </div>

        </div>



        {/* AI Status */}

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-5">

            AI System Status

          </h2>



          <div className="space-y-5">

            <div className="flex justify-between">

              <p className="text-gray-500">

                Forecast Engine

              </p>

              <p className="font-bold text-green-500">

                Active

              </p>

            </div>



            <div className="flex justify-between">

              <p className="text-gray-500">

                ARIMA Model

              </p>

              <p className="font-bold text-cyan-500">

                Running

              </p>

            </div>



            <div className="flex justify-between">

              <p className="text-gray-500">

                Dataset Status

              </p>

              <p className="font-bold text-purple-500">

                Updated

              </p>

            </div>



            <div className="flex justify-between">

              <p className="text-gray-500">

                API Health

              </p>

              <p className="font-bold text-orange-500">

                Stable

              </p>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default DashboardPage;