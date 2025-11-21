import { useContext } from "react";
import { NewsContext } from "../context/NewsContext";
import NewsCard from "../components/NewsCard";

const HomePage = () => {
  const { news, loading } = useContext(NewsContext);

  if (loading) return <h1 className="text-center mt-10">Loading...</h1>;

  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {news.map((item, index) => (
        <NewsCard key={index} item={item} />
      ))}
    </div>
  );
};

export default HomePage;
