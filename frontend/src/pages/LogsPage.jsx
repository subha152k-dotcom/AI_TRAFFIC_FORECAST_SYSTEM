import MainLayout from "../layouts/MainLayout";

function LogsPage() {

  const logs = [

    {
      endpoint: "/traffic-forecast",
      status: "200 OK"
    },

    {
      endpoint: "/traffic-alerts",
      status: "200 OK"
    },

    {
      endpoint: "/traffic-analytics",
      status: "500 Error"
    }

  ];



  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        API Logs

      </h1>

      <p className="text-gray-500 mt-2">

        System API monitoring logs

      </p>



      <div className="bg-white rounded-2xl shadow p-6 mt-10">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="text-left p-4">
                Endpoint
              </th>

              <th className="text-left p-4">
                Status
              </th>

            </tr>

          </thead>



          <tbody>

            {logs.map((log, index) => (

              <tr
                key={index}
                className="border-b"
              >

                <td className="p-4">
                  {log.endpoint}
                </td>

                <td className="p-4">
                  {log.status}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </MainLayout>
  );
}

export default LogsPage;