export default function DestinationCard({ imageSrc, title, caption }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-xs mx-auto my-6 transform transition-transform duration-300 hover:scale-105 cursor-pointer">
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-56 object-cover rounded-t-xl"
      />
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="mt-2 text-gray-600">{caption}</p>
      </div>
    </div>
  );
}
