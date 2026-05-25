import API from "./api";

export const getMobilityData = async () => {

  try {

    const response = await API.get(
      "/mobility-recommendations"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};