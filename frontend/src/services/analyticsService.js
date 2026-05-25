import API from "./api";

export const getAnalyticsData = async () => {

  try {

    const response = await API.get(
      "/traffic-analytics"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};