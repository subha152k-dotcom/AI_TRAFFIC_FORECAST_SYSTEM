import MainLayout from "../layouts/MainLayout";

import {
  useEffect,
  useState
} from "react";

import {
  getForecastData
} from "../services/forecastService";

function ForecastPage() {

  const [forecast, setForecast] = useState([]);




  useEffect(() => {

    fetchForecast();

  }, []);




  const fetchForecast = async () => {

    try {

      const data = await getForecastData();

      console.log(data);



      setForecast(
        data.forecast || []
      );

    }

    catch (error) {

      console.log(error);

    }

  };




  return (

    <MainLayout>

      <h1 className="text-4xl font-bold text-gray-800">

        Traffic Forecast Analytics

      </h1>

      <p className="text-gray-500 mt-2">

        Real backend forecast data

      </p>



      <div className="bg-white rounded-2xl shadow p-6 mt-10">

        {

          forecast.length === 0

          ?

          (

            <p className="text-red-500 text-xl">

              No Forecast Data Found

            </p>

          )

          :

          (

            <table className="w-full">

              <thead>

                <tr className="border-b">

                  <th className="text-left p-4">

                    Date

                  </th>

                  <th className="text-left p-4">

                    Predicted Traffic

                  </th>

                </tr>

              </thead>



              <tbody>

                {

                  forecast.map((item, index) => (

                    <tr
                      key={index}
                      className="border-b"
                    >

                      <td className="p-4">

                        {item.ds}

                      </td>



                      <td className="p-4">

                        {Math.round(item.yhat)}

                      </td>

                    </tr>

                  ))

                }

              </tbody>

            </table>

          )

        }

      </div>

    </MainLayout>
  );
}

export default ForecastPage;