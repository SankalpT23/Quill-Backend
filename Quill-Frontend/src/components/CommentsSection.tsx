import { useState } from "react";
import { MessageCircle, Heart, CornerDownRight } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface CommentResponse {
  id: string;
  content: string;
  createdAt: string;
  username: string;
}

const CommentItem = ({ comment }: { comment: CommentResponse }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className={`group/comment`}>
      <div className="flex items-start gap-3 py-4 hover:bg-muted/30 -mx-3 px-3 rounded-xl transition-colors duration-200">
        <div className="w-8 h-8 rounded-full bg-muted flex-shrink-0 mt-0.5 hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer" />
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer">
              {comment.username}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed selection:bg-primary/15">{comment.content}</p>
          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-1 text-xs transition-all duration-200 hover:scale-105 active:scale-90 ${
                liked ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              <Heart size={12} fill={liked ? "currentColor" : "none"} />
              <span>{liked ? "1" : "0"}</span>
            </button>
            <button
              onClick={() => toast.info("Nested replies rely on updated backend schema!")}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors active:scale-95"
            >
              <CornerDownRight size={12} />
              Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CommentsSection = ({ postId }: { postId?: string }) => {
  const [newComment, setNewComment] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const { isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const { data: comments = [], isLoading } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await api.get(`/posts/${postId}/comments`);
      return res.data;
    },
    enabled: !!postId
  });

  const mutation = useMutation({
    mutationFn: async (content: string) => {
      return await api.post(`/posts/${postId}/comments`, { content });
    },
    onSuccess: () => {
      toast.success("Response published!");
      setNewComment("");
      setIsFocused(false);
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
    },
    onError: () => {
      toast.error("Failed to post response. Have you signed in?");
    }
  });

  const handleSubmit = () => {
    if (!isAuthenticated) {
      toast.error("You must be signed in to leave a response!");
      return;
    }
    if (newComment.trim()) {
      mutation.mutate(newComment);
    }
  };

  return (
    <section className="mt-12 space-y-6">
      <h2 className="font-serif text-2xl font-semibold text-foreground flex items-center gap-2">
        <MessageCircle size={22} className="text-primary" />
        Responses ({comments.length})
      </h2>

      {/* New comment */}
      <div
        className={`bg-card rounded-2xl p-4 border transition-all duration-300 ${
          isFocused ? "border-primary/30 shadow-sm" : "border-border/40"
        }`}
      >
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => !newComment && setIsFocused(false)}
          placeholder="Share your thoughts..."
          className="w-full bg-transparent resize-none outline-none text-sm text-foreground placeholder:text-muted-foreground min-h-[60px] font-sans transition-all"
          style={{ minHeight: isFocused ? "100px" : "60px" }}
        />
        <div
          className={`flex justify-between items-center pt-2 transition-all duration-300 ${
            isFocused ? "opacity-100 max-h-20" : "opacity-0 max-h-0 overflow-hidden"
          }`}
        >
          <span className="text-xs text-muted-foreground">
            {newComment.length > 0 ? `${newComment.length} characters` : ""}
          </span>
          <button
            onClick={handleSubmit}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-medium hover:scale-[1.03] active:scale-[0.97] transition-transform disabled:opacity-40"
            disabled={!newComment.trim() || mutation.isPending}
          >
            {mutation.isPending ? "Posting..." : "Respond"}
          </button>
        </div>
      </div>

      {/* Comments list */}
      <div className="divide-y divide-border/60">
        {isLoading ? (
          <div className="py-4 text-muted-foreground animate-pulse text-sm">Loading responses...</div>
        ) : comments.length === 0 ? (
          <div className="py-8 text-center text-muted-foreground text-sm">Be the first to respond!</div>
        ) : (
          comments.map((comment: CommentResponse) => (
            <CommentItem key={comment.id} comment={comment} />
          ))
        )}
      </div>
    </section>
  );
};

export default CommentsSection;
