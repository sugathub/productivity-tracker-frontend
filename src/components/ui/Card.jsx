const Card = ({ title, value, icon: Icon }) => {
  return (
    <div className="bg-orange-100 rounded-2xl p-5 shadow-sm border border-black hover:shadow-md transition">
      
      <div className="flex justify-between items-center">
        <p className="text-gray-500 text-sm">{title}</p>
        {Icon && <Icon size={20} className="text-indigo-500" />}
      </div>

      <h2 className="text-2xl font-semibold mt-3">{value}</h2>

    </div>
  );
};

export default Card;