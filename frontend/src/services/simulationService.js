import API from "./api";

export const getSimulationData = async () => {

  try {

    const response = await API.get(
      "/traffic-simulation"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};