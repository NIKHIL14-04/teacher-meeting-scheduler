export const getDayName = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
  });
};

export const getTime = (date) => {
  return new Date(date)
    .toTimeString()
    .slice(0, 5);
};