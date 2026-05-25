import API from "./api";

export const getModelComparison = async () => {

  try {

    const response = await API.get(
      "/model-comparison"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};