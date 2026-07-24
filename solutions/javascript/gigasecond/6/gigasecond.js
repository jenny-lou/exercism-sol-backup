const GIGASECOND_IN_MS = Math.pow(10, 12);

export const gigasecond = (pastDate) => {
    return new Date(pastDate.getTime(pastDate) + GIGASECOND_IN_MS);
};
