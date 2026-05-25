import API from "./api";

export const getPeakHourData = async () => {

  try {

    const response = await API.get(
      "/peak-hour-analytics"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};