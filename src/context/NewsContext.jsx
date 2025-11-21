import { createContext, useState, useEffect } from "react";
import { fetchTopHeadlines } from "../api/NewsApi";

export const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    setLoading(true);
    const data = await fetchTopHeadlines();
    console.log("News in Context:", data);  // VERY IMPORTANT
    setNews(data);
    setLoading(false);
  };

  return (
    <NewsContext.Provider value={{ news, loading }}>
      {children}
    </NewsContext.Provider>
  );
};
