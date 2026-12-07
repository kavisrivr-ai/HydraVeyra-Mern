
import api from "./api";

export const createSample = async (sampleData) => {
  const response = await api.post("/samples", sampleData);
  return response.data;
};

export const getSamples = async () => {
  const response = await api.get("/samples");
  return response.data;
};

export const updateSample = async (id, sampleData) => {
  const response = await api.put(
    `/samples/${id}`,
    sampleData
  );

  return response.data;
};

export const deleteSample = async (id) => {
  const response = await api.delete(`/samples/${id}`);
  return response.data;
};
