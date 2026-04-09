import heroImage from "@/assets/hero-reading.png";
import TagPills from "@/components/TagPills";
import ArticleCard from "@/components/ArticleCard";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import api from "@/lib/api";

interface Tag {
  id: number;
  name: string;
}

interface PostResponse {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  userName: string;
  tags: Tag[];
}

const Index = () => {
  const [activeTag, setActiveTag] = useState("All");

  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts", activeTag],
    queryFn: async () => {
      const endpoint = activeTag === "All" ? "/posts" : `/posts/tag/${activeTag}`;
      const res = await api.get(endpoint);
      return activeTag === "All" ? res.data.content : res.data;
    },
  });

  const filtered = posts || [];

  return (
    <div className="min-h-screen bg-background page-transition">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 pt-8 pb-12 md:pt-16 md:pb-20">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-6 animate-fade-up">
              <p className="text-sm font-medium text-primary tracking-wide uppercase">Welcome to Quill</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-[1.15]">
                Stories that stay
                <br />
                <span className="italic text-primary">with you.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                A warm corner of the internet for thoughtful writing, curious minds, and words that matter.
              </p>
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={heroImage}
                  alt="A warm reading scene with an open book and dried flowers"
                  width={1920}
                  height={1080}
                  className="w-full h-64 md:h-80 lg:h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tags + Feed */}
      <section className="container mx-auto px-4 md:px-6 pb-32 md:pb-16">
        <div className="mb-8">
          <TagPills onTagSelect={setActiveTag} />
        </div>

        {isLoading ? (
          <div className="text-center py-20 animate-pulse text-muted-foreground">
            Loading stories...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((article: PostResponse, i: number) => {
              const tags = article.tags?.map((t: Tag) => t.name) || [];
              const excerpt = article.content?.substring(0, 120) + "...";
              const readTime = Math.max(1, Math.ceil((article.content?.split(" ").length || 0) / 200)) + " min read";
              const thumbnail = article.imageUrl ? `http://localhost:8080${article.imageUrl}` : heroImage;

              return (
                <ArticleCard
                  key={article.id}
                  id={String(article.id)}
                  title={article.title}
                  excerpt={excerpt}
                  author={article.userName}
                  readTime={readTime}
                  tags={tags}
                  thumbnail={thumbnail}
                  delay={i * 100}
                />
              );
            })}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="font-serif text-xl">No stories found for this topic yet.</p>
            <p className="text-sm mt-2">Check back soon or explore other tags.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
