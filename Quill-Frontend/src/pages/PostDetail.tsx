import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart, Share2, Bookmark, MessageCircle, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import CommentsSection from "@/components/CommentsSection";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";
import heroImage from "@/assets/hero-reading.png";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

interface Tag {
  id: number;
  name: string;
}

const PostDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const { data: article, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => {
      const res = await api.get(`/posts/${id}`);
      const bg = res.data;
      return {
        ...bg,
        tags: bg.tags?.map((t: Tag) => t.name) || [],
        date: new Date(bg.createdAt).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
        readTime: Math.max(1, Math.ceil((bg.content?.split(" ").length || 0) / 200)) + " min read",
        author: bg.userName,
        authorEmail: bg.userEmail,
        thumbnail: bg.imageUrl ? `http://localhost:8080${bg.imageUrl}` : heroImage
      };
    },
  });
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this story?")) {
      try {
        setIsDeleting(true);
        await api.delete(`/posts/${id}`);
        toast.success("Story deleted");
        navigate("/");
      } catch (error) {
        toast.error("Failed to delete story");
        setIsDeleting(false);
      }
    }
  };

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
    if (!liked) toast.success("Added to your liked stories");
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    toast.success(bookmarked ? "Removed from bookmarks" : "Saved to bookmarks");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background page-transition">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground animate-pulse">
          Loading story...
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background page-transition">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-3xl text-foreground">Story not found</h1>
          <Link to="/" className="text-primary link-underline mt-4 inline-block">Back to feed</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background page-transition">
      <Navbar />

      <article className="container mx-auto px-4 md:px-6 pt-8 pb-32 md:pb-16">
        <div className="max-w-[65ch] mx-auto">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:gap-3 active:scale-95 transition-all duration-200 mb-8 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to stories
          </Link>

          {/* Header */}
          <header className="space-y-6 mb-12 animate-fade-up">
            <div className="flex gap-2 flex-wrap">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium hover:bg-primary/20 cursor-default transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              {article.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-muted group-hover:ring-2 group-hover:ring-primary/30 transition-all duration-300" />
                <span className="font-medium text-foreground group-hover:text-primary transition-colors">{article.author}</span>
              </div>
              <span>·</span>
              <span>{article.date}</span>
              <span>·</span>
              <span>{article.readTime}</span>
              
              {user && user.sub === article.authorEmail && (
                <>
                  <span>·</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => navigate(`/write?edit=${id}`)} className="text-primary hover:underline transition-all">Edit</button>
                    <span className="text-border">|</span>
                    <button onClick={handleDelete} disabled={isDeleting} className="text-destructive hover:underline transition-all">
                      {isDeleting ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </header>

          {/* Featured Image */}
          <div className="rounded-2xl overflow-hidden mb-12 animate-fade-up group" style={{ animationDelay: "150ms" }}>
            <img
              src={article.thumbnail}
              alt={article.title}
              className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          </div>

          {/* Content — text selection highlight */}
          <div className="prose-quill animate-fade-up selection:bg-primary/15 selection:text-foreground" style={{ animationDelay: "250ms" }}>
            {article.content.split("\n\n").map((paragraph, i) => (
              <p key={i} className="text-foreground/90 leading-[1.85] text-[1.05rem] md:text-lg mb-6 font-sans">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between py-8 mt-8 border-t border-b border-border">
            <div className="flex items-center gap-4">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 text-sm transition-all duration-200 group hover:scale-105 active:scale-90 ${
                  liked ? "text-primary" : "text-muted-foreground hover:text-primary"
                }`}
              >
                <Heart
                  size={18}
                  fill={liked ? "currentColor" : "none"}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>{likeCount}</span>
              </button>
              <a
                href="#comments"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                <span>3</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleBookmark}
                className={`p-2.5 rounded-xl transition-all duration-200 hover:scale-110 active:scale-90 ${
                  bookmarked ? "bg-primary/10 text-primary" : "hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
                aria-label={bookmarked ? "Remove bookmark" : "Bookmark"}
              >
                <Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} />
              </button>
              <button
                onClick={handleShare}
                className="p-2.5 rounded-xl hover:bg-muted transition-all duration-200 text-muted-foreground hover:text-foreground hover:scale-110 active:scale-90"
                aria-label="Share"
              >
                {copied ? <Check size={18} className="text-primary" /> : <Share2 size={18} />}
              </button>
            </div>
          </div>

          {/* Comments */}
          <div id="comments">
            <CommentsSection postId={id} />
          </div>
        </div>
      </article>

      {/* Sticky sidebar for desktop */}
      <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 space-y-3">
        <button
          onClick={handleLike}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl border transition-all duration-200 hover:scale-110 active:scale-90 ${
            liked
              ? "bg-primary/10 border-primary/30 text-primary"
              : "hover:bg-card border-border/40 text-muted-foreground hover:text-primary"
          }`}
        >
          <Heart size={20} fill={liked ? "currentColor" : "none"} />
          <span className="text-xs">{likeCount}</span>
        </button>
        <button
          onClick={handleBookmark}
          className={`flex flex-col items-center gap-1 p-3 rounded-2xl border transition-all duration-200 hover:scale-110 active:scale-90 ${
            bookmarked
              ? "bg-primary/10 border-primary/30 text-primary"
              : "hover:bg-card border-border/40 text-muted-foreground hover:text-primary"
          }`}
        >
          <Bookmark size={20} fill={bookmarked ? "currentColor" : "none"} />
        </button>
        <button
          onClick={handleShare}
          className="flex flex-col items-center gap-1 p-3 rounded-2xl hover:bg-card border border-border/40 transition-all duration-200 hover:scale-110 active:scale-90 group"
        >
          {copied ? (
            <Check size={20} className="text-primary" />
          ) : (
            <Share2 size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
          )}
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
