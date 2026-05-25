import API from "./api";

export const getAlerts = async () => {

  try {

    const response = await API.get(
      "/traffic-alerts"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};