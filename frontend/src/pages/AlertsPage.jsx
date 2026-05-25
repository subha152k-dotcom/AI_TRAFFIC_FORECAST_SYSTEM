import MainLayout from "../layouts/MainLayout";

function AlertsPage() {

  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        Traffic Alerts

      </h1>

      <p className="text-gray-500 mt-2">

        Real-time congestion and emergency alerts

      </p>



      <div className="space-y-6 mt-10">

        <div className="bg-red-100 border-l-4 border-red-500 p-6 rounded-2xl">

          High congestion expected on Route R002 between 6 PM - 8 PM

        </div>



        <div className="bg-yellow-100 border-l-4 border-yellow-500 p-6 rounded-2xl">

          Heavy rain may increase traffic delay by 25%

        </div>



        <div className="bg-blue-100 border-l-4 border-blue-500 p-6 rounded-2xl">

          Festival traffic surge predicted in downtown area

        </div>



        <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-2xl">

          Route optimization reduced congestion successfully

        </div>

      </div>

    </MainLayout>
  );
}

export default AlertsPage;