export const gigasecond = (pastDate) => {
    return new Date(Date.parse(pastDate) + 1_000_000_000_000);
};
