import API from "./api";

export const getForecastData = async () => {

  try {

    const response = await API.get(
      "/traffic-forecast"
    );

    console.log(response.data);

    return response.data;

  }

  catch (error) {

    console.log(error);

    return {
      forecast: []
    };

  }

};