import { useNavigate } from "react-router-dom";

interface CardProps {
  title: string;
  description: string;
  path: string;
}

export function Card({ title, description, path }: CardProps) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="cursor-pointer bg-white shadow-md rounded-2xl p-6 
                 hover:shadow-xl transition-all duration-300 
                 hover:scale-105 flex flex-col gap-3"
    >
      <h2 className="text-xl font-semibold text-gray-800">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}