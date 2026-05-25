import MainLayout from "../layouts/MainLayout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

function AnalyticsPage() {

  const trafficData = [

    {
      route: "R001",
      vehicles: 1200
    },

    {
      route: "R002",
      vehicles: 1800
    },

    {
      route: "R003",
      vehicles: 900
    },

    {
      route: "R004",
      vehicles: 1500
    }

  ];



  const congestionData = [

    {
      name: "Low",
      value: 25
    },

    {
      name: "Medium",
      value: 45
    },

    {
      name: "High",
      value: 30
    }

  ];



  const COLORS = [

    "#22c55e",
    "#facc15",
    "#ef4444"
  ];



  return (

    <MainLayout>

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">

            Traffic Analytics

          </h1>

          <p className="text-gray-500 mt-2">

            AI-driven traffic insights and congestion analytics

          </p>

        </div>



        <button className="bg-cyan-500 text-white px-6 py-3 rounded-2xl shadow">

          Export Analytics

        </button>

      </div>



      {/* Top Cards */}

      <div className="grid grid-cols-4 gap-6 mt-10">

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500">

            Total Vehicles

          </h2>

          <p className="text-4xl font-bold text-cyan-500 mt-4">

            5400

          </p>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500">

            Avg Congestion

          </h2>

          <p className="text-4xl font-bold text-red-500 mt-4">

            72%

          </p>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500">

            Peak Route

          </h2>

          <p className="text-4xl font-bold text-purple-500 mt-4">

            R002

          </p>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-gray-500">

            Avg Speed

          </h2>

          <p className="text-4xl font-bold text-green-500 mt-4">

            48 km/h

          </p>

        </div>

      </div>



      {/* Charts */}

      <div className="grid grid-cols-2 gap-6 mt-10">

        {/* Bar Chart */}

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-6">

            Route Traffic Analysis

          </h2>



          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={trafficData}>

                <XAxis dataKey="route" />

                <YAxis />

                <Tooltip />



                <Bar
                  dataKey="vehicles"
                  fill="#06b6d4"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>



        {/* Pie Chart */}

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold text-gray-800 mb-6">

            Congestion Distribution

          </h2>



          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={congestionData}
                  dataKey="value"
                  outerRadius={120}
                  label
                >

                  {congestionData.map((entry, index) => (

                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />

                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>



      {/* Insights */}

      <div className="bg-white p-6 rounded-2xl shadow mt-10">

        <h2 className="text-2xl font-bold text-gray-800 mb-6">

          AI Traffic Insights

        </h2>



        <div className="space-y-4">

          <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded-xl">

            Route R002 experiencing highest congestion during evening hours

          </div>



          <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-xl">

            Average traffic load increased by 18% compared to yesterday

          </div>



          <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-xl">

            Route optimization reduced congestion by 12%

          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default AnalyticsPage;