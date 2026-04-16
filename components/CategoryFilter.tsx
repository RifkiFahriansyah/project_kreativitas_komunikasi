"use client";

import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
      {categories.map((cat) => {
        const isActive = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm
                        font-medium whitespace-nowrap transition-colors duration-200 ${
                          isActive
                            ? "text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground bg-card shadow-soft"
                        }`}
          >
            {isActive && (
              <motion.div
                layoutId="cat-active"
                className="absolute inset-0 bg-primary rounded-xl shadow-md shadow-primary/20"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative z-10 text-base">{cat.icon}</span>
            <span className="relative z-10">
              {cat.name}
              <span className="ml-1 opacity-60">({cat.count})</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
