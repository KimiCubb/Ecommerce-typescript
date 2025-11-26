import React, { useState } from "react";
import { getPlaceholderImage } from "../utils/imageUtils";

interface ProductImageProps {
  src: string;
  alt: string;
  category: string;
  className?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  category,
  className = "",
  width = 300,
  height = 300,
  style,
}) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const handleImageLoad = () => {
    setImageError(false);
  };

  return (
    <img
      src={imageError ? getPlaceholderImage(width, height, category) : src}
      alt={alt}
      className={className}
      style={style}
      onError={handleImageError}
      onLoad={handleImageLoad}
    />
  );
};

export default ProductImage;
