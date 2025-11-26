/**
 * @param width - Image width in pixels
 * @param height - Image height in pixels
 * @param category - Product category for color coding
 * @returns Placeholder image URL
 */
export const getPlaceholderImage = (
  width: number = 300,
  height: number = 300,
  category: string = "product"
): string => {
  const categoryColors: Record<string, string> = {
    electronics: "4F46E5",
    jewelery: "F59E0B",
    "men's clothing": "10B981",
    "women's clothing": "EC4899",
    product: "6B7280",
  };

  const color = categoryColors[category] || categoryColors.product;
  const text = category.replace(/'/g, "").replace(/\s+/g, "+");

  return `https://via.placeholder.com/${width}x${height}/${color}/FFFFFF?text=${text}`;
};
