import { useNavigate } from "react-router-dom";

interface CategoryTileProps {
  category: string;
  bgImage: string;
}

const CategoryTile = ({ category, bgImage }: CategoryTileProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/catalog?category=${category.toLowerCase()}`);
  };

  return (
    <div
      onClick={handleClick}
      className="relative rounded-lg overflow-hidden cursor-pointer h-40 flex items-center justify-center transform transition-transform duration-300 hover:scale-105"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <h3 className="relative z-10 text-white text-xl font-bold drop-shadow-lg">
        {category}
      </h3>
    </div>
  );
};

export default CategoryTile;
