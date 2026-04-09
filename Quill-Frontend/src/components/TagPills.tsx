import { useState } from "react";

const tags = [
  { label: "All", color: "bg-primary/10 text-primary" },
  { label: "Technology", color: "bg-tag-sage/20 text-secondary-foreground" },
  { label: "Design", color: "bg-tag-terracotta/20 text-foreground" },
  { label: "Philosophy", color: "bg-tag-rose/20 text-foreground" },
  { label: "Travel", color: "bg-tag-sand/20 text-foreground" },
  { label: "Culture", color: "bg-tag-sage/20 text-secondary-foreground" },
  { label: "Science", color: "bg-primary/10 text-primary" },
  { label: "Wellness", color: "bg-tag-rose/20 text-foreground" },
];

interface TagPillsProps {
  onTagSelect?: (tag: string) => void;
}

const TagPills = ({ onTagSelect }: TagPillsProps) => {
  const [active, setActive] = useState("All");

  const handleClick = (label: string) => {
    setActive(label);
    onTagSelect?.(label);
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {tags.map((tag) => (
        <button
          key={tag.label}
          onClick={() => handleClick(tag.label)}
          className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] ${
            active === tag.label
              ? "bg-primary text-primary-foreground shadow-sm"
              : tag.color
          }`}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
};

export default TagPills;
