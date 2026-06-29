import api from "../api/axios";

export const getAvailability = () =>
  api.get("/availability");

export const saveAvailability = (data) =>
  api.post("/availability", data);