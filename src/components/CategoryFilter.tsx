import React from "react";
import { useCategories } from "../api/products";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  const { data: categories, isLoading, error } = useCategories();

  if (isLoading) {
    return (
      <div className="d-flex align-items-center justify-content-center">
        <div
          className="spinner-border spinner-border-sm text-primary me-2"
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="text-muted">Loading categories...</span>
      </div>
    );
  }

  if (error || !categories) {
    return <div className="text-danger small">Failed to load categories</div>;
  }

  return (
    <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-3 mb-4">
      <label
        htmlFor="category-select"
        className="fs-6 fw-medium text-brand-primary text-nowrap"
      >
        Filter by Category:
      </label>
      <select
        id="category-select"
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="form-select shadow-sm"
        style={{ minWidth: "200px" }}
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category.charAt(0).toUpperCase() +
              category.slice(1).replace(/'/g, "'")}
          </option>
        ))}
      </select>

      {selectedCategory && (
        <button
          onClick={() => onCategoryChange("")}
          className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"
        >
          <span>✕</span>
          Clear Filter
        </button>
      )}
    </div>
  );
};

export default CategoryFilter;
