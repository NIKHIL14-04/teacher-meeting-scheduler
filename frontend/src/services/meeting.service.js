import api from "../api/axios";

export const getMeetings = () => api.get("/meetings");

export const getDashboard = () =>
  api.get("/meetings/dashboard");

export const getTodayMeetings = () =>
  api.get("/meetings/today");

export const getUpcomingMeetings = () =>
  api.get("/meetings/upcoming");

export const createMeeting = (data) =>
  api.post("/meetings", data);

export const deleteMeeting = (id) =>
  api.delete(`/meetings/${id}`);