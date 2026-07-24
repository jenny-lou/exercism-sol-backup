export const gigasecond = (pastDate) => {
    const GIGASECOND_IN_MS = Math.pow(10, 12);
    return new Date(pastDate.getTime(pastDate) + GIGASECOND_IN_MS);
};
