/**
 * Single movie card with poster, title, year, type and hover animation.
 */
export default function MovieCard({ movie, onClick }) {
  const { Poster, Title, Year, Type, imdbID } = movie;

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(movie)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onClick?.(movie)}
      className="bg-netflix-card rounded-lg overflow-hidden border border-gray-800 cursor-pointer transition duration-300 hover:scale-105 hover:border-gray-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-netflix-red"
    >
      <div className="aspect-[2/3] bg-gray-800 relative overflow-hidden">
        {Poster && Poster !== 'N/A' ? (
          <img
            src={Poster}
            alt={Title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">
            No poster
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-white truncate" title={Title}>
          {Title}
        </h3>
        <div className="flex items-center gap-2 mt-1 text-gray-400 text-sm">
          <span>{Year}</span>
          <span>•</span>
          <span className="capitalize">{Type}</span>
        </div>
      </div>
    </article>
  );
}
