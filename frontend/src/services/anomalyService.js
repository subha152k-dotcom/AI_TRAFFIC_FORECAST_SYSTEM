import API from "./api";

export const getAnomalyData = async () => {

  try {

    const response = await API.get(
      "/traffic-anomalies"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};