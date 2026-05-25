import API from "./api";

export const getHeatmapData = async () => {

  try {

    const response = await API.get(
      "/traffic-heatmap"
    );

    return response.data;

  }

  catch (error) {

    console.log(error);

  }

};