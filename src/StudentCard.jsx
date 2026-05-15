function StudentCard({ name, role, id, image }) {
  return (
    <div className="flex items-center gap-5 border-2 border-blue-400 rounded-xl p-5 w-[400px] shadow-lg mt-10">
      <img
        src={image}
        alt={name}
        className="w-24 h-24 object-cover rounded-full"
      />

      <div>
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        <p className="text-gray-600">{role}</p>
        <p className="text-sm text-blue-600 font-semibold mt-1">
          ID NO: {id}
        </p>
      </div>
    </div>
  );
}

export default StudentCard;