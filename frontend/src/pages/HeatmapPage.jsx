import MainLayout from "../layouts/MainLayout";

function HeatmapPage() {

  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        Heatmap Analytics

      </h1>

      <p className="text-gray-500 mt-2">

        Traffic congestion heatmap visualization

      </p>



      <div className="bg-white rounded-2xl shadow p-10 mt-10">

        <div className="grid grid-cols-4 gap-6">

          <div className="bg-red-500 h-40 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">

            High

          </div>



          <div className="bg-yellow-400 h-40 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">

            Medium

          </div>



          <div className="bg-green-500 h-40 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">

            Low

          </div>



          <div className="bg-orange-500 h-40 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">

            Peak

          </div>

        </div>



        <div className="mt-10 bg-gray-100 h-96 rounded-2xl flex items-center justify-center">

          <h2 className="text-3xl text-gray-400 font-bold">

            Traffic Heatmap Visualization

          </h2>

        </div>

      </div>

    </MainLayout>
  );
}

export default HeatmapPage;