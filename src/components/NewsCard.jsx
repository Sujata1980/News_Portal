const NewsCard = ({ item }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      {item.image_url && (
        <img
          src={item.image_url}
          alt="news"
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-4">
        <h2 className="text-lg font-bold">{item.title}</h2>
        <p className="text-sm text-gray-700 mt-2">
          {item.description || "No description available"}
        </p>

        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 mt-3 inline-block"
        >
          Read more →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
