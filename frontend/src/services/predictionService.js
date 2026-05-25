import API from "./api";

export const getPredictionHistory = async () => {

  try {

    const response = await API.get(
      "/prediction-history"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};