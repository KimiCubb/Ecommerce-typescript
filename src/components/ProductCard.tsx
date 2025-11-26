import React, { useState } from "react";
import type { Product } from "../types/product";
import { useAppDispatch } from "../hooks/redux";
import { addToCart } from "../store/cartSlice";
import { useToast } from "../hooks/useToast";
import ProductImage from "./ProductImage";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useAppDispatch();
  const { addToast } = useToast();
  const [isFlipped, setIsFlipped] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    addToast("Item added to cart!", "success", 2000);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="text-yellow-400 text-base mr-0.5">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="text-yellow-400 text-base mr-0.5">
          ★
        </span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="text-gray-300 text-base mr-0.5">
          ☆
        </span>
      );
    }

    return stars;
  };

  return (
    <div
      className={`flip-card ${isFlipped ? "flipped" : ""}`}
      style={{ height: "450px" }}
    >
      <div className="flip-card-inner">
        {/* Front Side */}
        <div className="flip-card-front">
          <div className="card h-100 shadow-sm border-0 hover-shadow">
            <div
              className="card-img-top bg-light product-image-container p-3"
              style={{ height: "200px" }}
            >
              <ProductImage
                src={product.image}
                alt={product.title}
                category={product.category}
                className="img-fluid"
                style={{
                  maxHeight: "170px",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
                width={300}
                height={300}
              />
            </div>

            <div className="card-body d-flex flex-column">
              <div className="text-brand-primary text-uppercase fw-bold small mb-2">
                {product.category}
              </div>
              <h6
                className="card-title fw-semibold lh-sm mb-2"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {product.title}
              </h6>

              <div className="mb-2">
                <div className="d-flex align-items-center mb-1">
                  {renderStars(product.rating.rate)}
                </div>
                <small className="text-muted">
                  {product.rating.rate} ({product.rating.count})
                </small>
              </div>

              <div className="mt-auto">
                <div className="h5 text-success fw-bold mb-2">
                  ${product.price.toFixed(2)}
                </div>
                <div className="d-grid gap-1">
                  <button
                    className="btn btn-brand-primary btn-sm"
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => setIsFlipped(true)}
                  >
                    More Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Side */}
        <div className="flip-card-back">
          <div className="card h-100 shadow-sm border-0 d-flex flex-column">
            <div className="card-header bg-brand-primary text-white py-2">
              <h6
                className="card-title mb-0 fw-semibold small"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {product.title}
              </h6>
              <small
                className="opacity-75 text-uppercase"
                style={{ fontSize: "0.7rem" }}
              >
                {product.category}
              </small>
            </div>
            <div className="card-body d-flex flex-column p-3 flex-fill">
              <div className="mb-2 flex-fill">
                <h6 className="fw-bold text-brand-primary mb-1 small">
                  Description:
                </h6>
                <p
                  className="small text-muted lh-sm mb-2"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 6,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    fontSize: "0.8rem",
                  }}
                >
                  {product.description}
                </p>
              </div>

              <div className="mb-2">
                <div className="d-flex align-items-center justify-content-between mb-1">
                  <div className="d-flex align-items-center">
                    {renderStars(product.rating.rate)}
                  </div>
                  <div className="h5 text-success fw-bold mb-0">
                    ${product.price.toFixed(2)}
                  </div>
                </div>
                <small className="text-muted" style={{ fontSize: "0.7rem" }}>
                  {product.rating.rate}/5 ({product.rating.count} reviews)
                </small>
              </div>

              <div className="mt-auto">
                <div className="d-grid gap-1">
                  <button
                    className="btn btn-brand-primary btn-sm"
                    onClick={handleAddToCart}
                  >
                    🛒 Add to Cart
                  </button>
                  <button
                    className="btn btn-outline-secondary btn-sm py-1"
                    onClick={() => setIsFlipped(false)}
                    style={{ fontSize: "0.75rem" }}
                  >
                    ← Back
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
