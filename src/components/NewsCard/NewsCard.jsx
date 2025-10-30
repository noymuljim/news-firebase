import React from "react";
import { FaStar, FaEye, FaShareAlt, FaBookmark } from "react-icons/fa";
import moment from "moment";
import { BsBookmark } from "react-icons/bs";
import { GoShareAndroid } from "react-icons/go";

const NewsCard = ({ news }) => {
    const {
        title,
        rating,
        total_view,
        author,
        thumbnail_url,
        details,
        tags,
    } = news;

    return (
        <div className="card bg-base-100 shadow-md  rounded overflow-hidden">
            {/* Author Section */}
            <div className="flex justify-between items-center p-4 bg-base-200">
                <div className="flex items-center gap-3">
                    <img
                        src={author?.img}
                        alt={author?.name}
                        className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                        <h2 className="font-semibold text-sm">{author?.name}</h2>
                        <p className="text-xs text-gray-500">
                            {moment(author?.published_date).format("YYYY-MM-DD")}
                        </p>
                    </div>
                </div>
                <div className="flex gap-3 text-gray-500 text-lg">
                    <BsBookmark className="cursor-pointer hover:text-secondary" />
                    <GoShareAndroid className="cursor-pointer hover:text-secondary" />


                </div>
            </div>

            {/* News Content */}
            <div className="p-4">
                <h2 className="font-bold text-lg mb-2">{title}</h2>
                <img
                    src={thumbnail_url}
                    alt="news"
                    className="rounded-xl w-full object-cover mb-3"
                />
                <p className="text-sm text-gray-600 mb-2">
                    {details.slice(0, 180)}...
                    <span className="text-orange-400 cursor-pointer font-semibold">
                        Read More
                    </span>
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-2">
                    {tags?.map((tag, idx) => (
                        <span
                            key={idx}
                            className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Footer (Rating + Views) */}
            <div className="flex justify-between items-center p-4 border-t border-gray-300">
                <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                        <FaStar
                            key={i}
                            className={`${i < rating?.number ? "text-yellow-500" : "text-gray-300"
                                }`}
                        />
                    ))}
                    <span className="ml-2 text-gray-700 font-semibold">
                        {rating?.number.toFixed(1)}
                    </span>
                </div>

                <div className="flex items-center gap-1 text-gray-600">
                    <FaEye />
                    <span>{total_view}</span>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
