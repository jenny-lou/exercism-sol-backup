export const gigasecond = (pastDate) => {
    return new Date(pastDate.getTime(pastDate) + Math.pow(10, 12));
};
