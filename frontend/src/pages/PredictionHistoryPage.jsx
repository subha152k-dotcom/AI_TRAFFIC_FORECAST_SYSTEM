import MainLayout from "../layouts/MainLayout";

function PredictionHistoryPage() {

  const history = [

    {
      date: "2026-05-20",
      route: "R001",
      prediction: "High Traffic"
    },

    {
      date: "2026-05-21",
      route: "R002",
      prediction: "Medium Traffic"
    },

    {
      date: "2026-05-22",
      route: "R003",
      prediction: "Low Traffic"
    }

  ];



  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        Prediction History

      </h1>

      <p className="text-gray-500 mt-2">

        Historical AI prediction records

      </p>



      <div className="bg-white rounded-2xl shadow p-6 mt-10">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left p-4">
                Date
              </th>

              <th className="text-left p-4">
                Route
              </th>

              <th className="text-left p-4">
                Prediction
              </th>

            </tr>

          </thead>



          <tbody>

            {history.map((item, index) => (

              <tr
                key={index}
                className="border-b"
              >

                <td className="p-4">
                  {item.date}
                </td>

                <td className="p-4">
                  {item.route}
                </td>

                <td className="p-4">
                  {item.prediction}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </MainLayout>
  );
}

export default PredictionHistoryPage;