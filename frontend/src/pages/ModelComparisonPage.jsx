import MainLayout from "../layouts/MainLayout";

function ModelComparisonPage() {

  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        Model Comparison

      </h1>

      <p className="text-gray-500 mt-2">

        Prophet vs ARIMA model evaluation

      </p>



      <div className="grid grid-cols-2 gap-6 mt-10">

        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold text-cyan-500">

            Prophet Model

          </h2>



          <div className="space-y-4 mt-6">

            <div className="flex justify-between">

              <p>Accuracy</p>

              <p className="font-bold">
                96%
              </p>

            </div>



            <div className="flex justify-between">

              <p>RMSE</p>

              <p className="font-bold">
                4.2
              </p>

            </div>



            <div className="flex justify-between">

              <p>MAE</p>

              <p className="font-bold">
                2.8
              </p>

            </div>

          </div>

        </div>



        <div className="bg-white p-6 rounded-2xl shadow">

          <h2 className="text-2xl font-bold text-purple-500">

            ARIMA Model

          </h2>



          <div className="space-y-4 mt-6">

            <div className="flex justify-between">

              <p>Accuracy</p>

              <p className="font-bold">
                91%
              </p>

            </div>



            <div className="flex justify-between">

              <p>RMSE</p>

              <p className="font-bold">
                5.1
              </p>

            </div>



            <div className="flex justify-between">

              <p>MAE</p>

              <p className="font-bold">
                3.6
              </p>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default ModelComparisonPage;