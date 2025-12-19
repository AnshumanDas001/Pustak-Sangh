import React from 'react';
import { Link } from 'react-router-dom';

const DonationCard = ({ item }) => {
  return (
    <Link to={`/donations/${item._id}`} className="group block">
      <div className="rounded-lg overflow-hidden border bg-white shadow-sm group-hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
        <div className="bg-gray-100">
          {item.coverImage ? (
            <img
              src={item.coverImage}
              alt={item.title}
              className="w-full aspect-[2/3] object-cover"
            />
          ) : (
            <div className="w-full aspect-[2/3] flex items-center justify-center text-gray-400">No cover</div>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-indigo-700 transition-colors">{item.title}</h3>
          {item.distanceKm !== undefined && (
            <p className="text-xs text-gray-500 mt-0.5">{item.distanceKm} km away</p>
          )}
          {item.address && (
            <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">{item.address}</p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default DonationCard;
