import { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Image, Hash, X, Bold, Italic, Quote, List } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

const PREDEFINED_TAGS = ["Technology", "Design", "Philosophy", "Travel", "Culture", "Science", "Wellness"];

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [coverDragOver, setCoverDragOver] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("edit");
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (editId) {
      api.get(`/posts/${editId}`).then(res => {
        const post = res.data;
        setTitle(post.title);
        setContent(post.content);
        setTags(post.tags?.map((t: any) => t.name) || []);
        if (post.imageUrl) setImagePreview(`http://localhost:8080${post.imageUrl}`);
      }).catch(() => {
        toast.error("Failed to load story for editing");
      });
    }
  }, [editId]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setWordCount(e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0);
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === ",") && tagInput.trim()) {
      e.preventDefault();
      const tag = tagInput.trim().replace(",", "");
      if (!tags.includes(tag) && tags.length < 5) {
        setTags([...tags, tag]);
      }
      setTagInput("");
    }
    if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1));
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handlePublish = async () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to publish a story");
      navigate("/auth");
      return;
    }
    if (!title.trim()) {
      toast.error("Please add a title to your story");
      return;
    }
    if (!content.trim()) {
      toast.error("Your story needs some content");
      return;
    }
    
    setIsPublishing(true);
    let imageUrl = "";
    
    if (imageFile) {
       const formData = new FormData();
       formData.append("image", imageFile);
       try {
          const res = await api.post("/upload/image", formData, {
             headers: { "Content-Type": "multipart/form-data" }
          });
          imageUrl = res.data;
       } catch (error) {
          toast.error("Failed to upload image. Please try again.");
          setIsPublishing(false);
          return;
       }
    }

    try {
      const payload = {
         title,
         content,
         tags: tags.length ? tags : ["General"],
         imageUrl: imageUrl || (imagePreview?.startsWith("http") ? imagePreview.replace("http://localhost:8080", "") : "")
      };
      
      if (editId) {
        await api.put(`/posts/${editId}`, payload);
        toast.success("Story updated! 🎉");
      } else {
        await api.post("/posts", payload);
        toast.success("Story published! 🎉");
      }
      
      navigate("/");
    } catch (error) {
      toast.error(editId ? "Failed to update story." : "Failed to publish story.");
    } finally {
      setIsPublishing(false);
    }
  };

  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="min-h-screen bg-background page-transition">
      <Navbar />

      <div className="container mx-auto px-4 md:px-6 pt-8 pb-32 md:pb-16">
        <div className="max-w-[65ch] mx-auto">
          <div className="flex items-center justify-between mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground hover:gap-3 transition-all duration-200 group active:scale-95"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
              Back
            </Link>
            <div className="flex items-center gap-3">
              {wordCount > 0 && (
                <span className="text-xs text-muted-foreground animate-fade-up">
                  {wordCount} words · {readTime} min read
                </span>
              )}
              <button
                onClick={handlePublish}
                disabled={isPublishing}
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-medium hover:scale-[1.03] hover:shadow-md active:scale-[0.97] transition-all duration-200 disabled:opacity-70 disabled:hover:scale-100"
              >
                {isPublishing ? (editId ? "Updating..." : "Publishing...") : (editId ? "Update Story" : "Publish")}
              </button>
            </div>
          </div>

          <div className="space-y-8 animate-fade-up">
            <input 
               type="file" 
               accept="image/*" 
               ref={fileInputRef} 
               onChange={(e) => {
                 if (e.target.files && e.target.files[0]) {
                   setImageFile(e.target.files[0]);
                   setImagePreview(URL.createObjectURL(e.target.files[0]));
                 }
               }} 
               className="hidden" 
            />

            {/* Cover Image Placeholder / Preview */}
            <button
              onDragOver={(e) => { e.preventDefault(); setCoverDragOver(true); }}
              onDragLeave={() => setCoverDragOver(false)}
              onDrop={(e) => { 
                e.preventDefault(); 
                setCoverDragOver(false); 
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                   setImageFile(e.dataTransfer.files[0]);
                   setImagePreview(URL.createObjectURL(e.dataTransfer.files[0]));
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`w-full border-2 border-dashed rounded-2xl overflow-hidden flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.005] active:scale-[0.995] ${
                imagePreview ? "border-transparent h-64 md:h-80" : "py-12 gap-3"
              } ${
                coverDragOver
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary/60 hover:bg-muted/30"
              }`}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Cover Preview" className="w-full h-full object-cover" />
              ) : (
                <>
                  <Image size={28} className={`transition-transform duration-300 ${coverDragOver ? "scale-110" : ""}`} />
                  <span className="text-sm">{coverDragOver ? "Drop your image here" : "Add a cover image"}</span>
                </>
              )}
            </button>

            {/* Title */}
            <textarea
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Your story title..."
              className="w-full bg-transparent outline-none font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground placeholder:text-muted-foreground/40 resize-none leading-tight min-h-[80px] selection:bg-primary/15"
              rows={1}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = "auto";
                target.style.height = target.scrollHeight + "px";
              }}
            />

            {/* Tags */}
            <div className="flex items-center gap-2 flex-wrap">
              <Hash size={16} className="text-muted-foreground flex-shrink-0" />
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full font-medium animate-fade-up group"
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors active:scale-90"
                  >
                    <X size={10} />
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder={tags.length === 0 ? "Add tags (press Enter)" : tags.length < 5 ? "Add more..." : ""}
                disabled={tags.length >= 5}
                className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground/50 flex-1 min-w-[120px] font-sans disabled:opacity-40"
              />
            </div>

            {/* Predefined Tags Selector */}
            <div className="flex flex-wrap gap-2 mt-2 -ml-1">
              {PREDEFINED_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    if (!tags.includes(tag) && tags.length < 5) {
                      setTags([...tags, tag]);
                    }
                  }}
                  disabled={tags.includes(tag) || tags.length >= 5}
                  className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
                    tags.includes(tag) 
                      ? "bg-muted/50 text-muted-foreground opacity-50 cursor-not-allowed" 
                      : "bg-muted/40 hover:bg-primary/20 hover:text-primary text-foreground"
                  }`}
                >
                  + {tag}
                </button>
              ))}
            </div>

            <div className="w-full border-t border-border/40" />

            {/* Formatting toolbar (appears on focus) */}
            <div className="flex items-center gap-1 -mt-4">
              {[
                { icon: Bold, label: "Bold" },
                { icon: Italic, label: "Italic" },
                { icon: Quote, label: "Quote" },
                { icon: List, label: "List" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  onClick={() => toast.info(`${label} formatting coming soon!`)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 active:scale-90 transition-all"
                  aria-label={label}
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>

            {/* Content */}
            <textarea
              ref={contentRef}
              value={content}
              onChange={handleContentChange}
              placeholder="Start writing your story..."
              className="w-full bg-transparent outline-none text-foreground/90 text-lg leading-[1.85] placeholder:text-muted-foreground/40 resize-none min-h-[50vh] font-sans selection:bg-primary/15"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
