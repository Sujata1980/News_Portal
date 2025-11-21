export const fetchTopHeadlines = async () => {
  const apiKey = process.env.REACT_APP_NEWS_API_KEY;
  const baseUrl = process.env.REACT_APP_BASE_URL;

  const url = `${baseUrl}/latest?apikey=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log("API Data:", data);   // Should show STATUS + RESULTS

    return data.results || [];   // VERY IMPORTANT
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};
