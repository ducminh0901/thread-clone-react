import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Heart, MessageCircle, Repeat, Share2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function PostItem({ post }) {
    const navigate = useNavigate();

    return (
        <Card
            onClick={() => navigate(`/${post.username}/post/${post.id}`)} //
            className="border-none shadow-sm bg-white rounded-xl mb-4 cursor-pointer hover:bg-gray-50 transition"
        >
            <CardContent className="p-4 flex gap-3">
                {/* Avatar */}
                <Link
                    to={`/${post.username}`} //
                    onClick={(e) => e.stopPropagation()}
                >
                    <Avatar className="w-10 h-10">
                        <AvatarImage src={post.avatar} alt={post.username} />
                        <AvatarFallback>
                            {post.username[0].toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                </Link>

                {/* Nội dung */}
                <div className="flex-1">
                    {/* Header: username + time */}
                    <div className="flex justify-between items-center">
                        <Link
                            to={`/${post.username}`}
                            onClick={(e) => e.stopPropagation()} // ngăn card click
                            className="font-semibold text-sm sm:text-base hover:underline"
                        >
                            {post.username}
                        </Link>
                        <span className="text-xs text-gray-500">
                            {post.timeAgo}
                        </span>
                    </div>

                    {/* Nội dung bài */}
                    <p className="mt-2 text-gray-800 text-sm sm:text-base leading-relaxed">
                        {post.body}
                    </p>

                    {/* Hành động */}
                    <div className="flex gap-4 mt-3 text-gray-500 text-sm">
                        <button
                            className="flex items-center gap-1 hover:text-pink-600"
                            onClick={(e) => e.stopPropagation()} // tránh click card
                        >
                            <Heart className="w-4 h-4" /> {post.likes}
                        </button>
                        <button
                            className="flex items-center gap-1 hover:text-blue-500"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/${post.username}/post/${post.id}`);
                            }}
                        >
                            <MessageCircle className="w-4 h-4" />{" "}
                            {post.comments}
                        </button>
                        <button
                            className="flex items-center gap-1 hover:text-green-500"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Repeat className="w-4 h-4" /> {post.reposts}
                        </button>
                        <button
                            className="flex items-center gap-1 hover:text-gray-700"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Share2 className="w-4 h-4" /> {post.shares}
                        </button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
