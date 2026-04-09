import { useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Heart, Bookmark } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  readTime: string;
  tags: string[];
  thumbnail: string;
  delay?: number;
}

const tagColors: Record<string, string> = {
  Technology: "bg-tag-sage/20 text-secondary-foreground",
  Design: "bg-tag-terracotta/20 text-foreground",
  Philosophy: "bg-tag-rose/20 text-foreground",
  Travel: "bg-tag-sand/20 text-foreground",
  Culture: "bg-tag-sage/20 text-secondary-foreground",
  Science: "bg-primary/10 text-primary",
  Wellness: "bg-tag-rose/20 text-foreground",
};

const ArticleCard = ({ id, title, excerpt, author, readTime, tags, thumbnail, delay = 0 }: ArticleCardProps) => {
  const { ref, isVisible } = useScrollReveal(0.15);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarked(!bookmarked);
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Link to={`/post/${id}`} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-2xl">
        <article className="bg-card rounded-2xl overflow-hidden hover-lift border border-border/40 group-hover:border-primary/20 transition-colors">
          <div className="aspect-[16/10] overflow-hidden relative bg-muted">
            <img
              src={thumbnail}
              alt={title}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-active:scale-[1.02] ${imgLoaded ? "opacity-100" : "opacity-0"}`}
            />
            {/* Bookmark overlay button */}
            <button
              onClick={handleBookmark}
              className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-90 ${
                bookmarked
                  ? "bg-primary/90 text-primary-foreground"
                  : "bg-background/60 text-muted-foreground hover:bg-background/80"
              }`}
              aria-label={bookmarked ? "Remove bookmark" : "Bookmark this article"}
            >
              <Bookmark size={14} fill={bookmarked ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex gap-2 flex-wrap">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-xs px-2.5 py-1 rounded-full font-medium transition-colors duration-200 hover:opacity-80 cursor-default ${tagColors[tag] || "bg-muted text-muted-foreground"}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="font-serif text-xl font-semibold leading-snug text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
              {title}
            </h3>

            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {excerpt}
            </p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 group/author">
                <div className="w-6 h-6 rounded-full bg-muted transition-transform duration-200 group-hover/author:scale-110" />
                <span className="text-xs font-medium text-foreground group-hover/author:text-primary transition-colors">{author}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {readTime}
                </span>
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-1 transition-all duration-200 hover:scale-110 active:scale-90 ${
                    liked ? "text-primary" : "hover:text-primary"
                  }`}
                  aria-label={liked ? "Unlike" : "Like"}
                >
                  <Heart size={12} fill={liked ? "currentColor" : "none"} className="transition-all duration-200" />
                  <span className={`transition-colors ${liked ? "text-primary" : ""}`}>{likeCount}</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </div>
  );
};

export default ArticleCard;
