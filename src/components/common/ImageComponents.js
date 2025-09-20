// ImageComponents.js - Specialized wrapper components

import OptimizedImage from './OptimizedImage';

// Hero Image Component
export const HeroImage = ({ src, alt, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="hero"
    className={className}
    {...props}
  />
);

// Banner Image Component - Specifically for your AdvBanner case
export const BannerImage = ({ src, alt, className = '', style = {}, ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="banner"
    className={className}
    style={style}
    {...props}
  />
);

// Card Image Component
export const CardImage = ({ src, alt, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="card"
    className={className}
    {...props}
  />
);

// Avatar Image Component
export const AvatarImage = ({ src, alt, size = 80, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="avatar"
    width={size}
    height={size}
    className={className}
    fallbackSrc="/default-avatar.jpg"
    {...props}
  />
);

// Gallery Image Component
export const GalleryImage = ({ src, alt, onClick, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="gallery"
    onClick={onClick}
    className={className}
    {...props}
  />
);

// Product Image Component
export const ProductImage = ({ src, alt, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="product"
    className={className}
    {...props}
  />
);

// Thumbnail Image Component
export const ThumbnailImage = ({ src, alt, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="thumbnail"
    className={className}
    {...props}
  />
);

// Background Image Component
export const BackgroundImage = ({ src, alt, className = '', ...props }) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="background"
    className={className}
    {...props}
  />
);

// Responsive Image Component - Auto adapts based on screen size
export const ResponsiveImage = ({ 
  src, 
  alt, 
  desktopAspectRatio = '16/9',
  mobileAspectRatio = '4/3',
  className = '', 
  ...props 
}) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  
  return (
    <OptimizedImage
      src={src}
      alt={alt}
      type="custom"
      aspectRatio={isMobile ? mobileAspectRatio : desktopAspectRatio}
      className={`responsive-image ${className}`}
      customConfig={{
        showSkeleton: true,
        effect: 'blur',
        useWrapper: true,
        preserveAspectRatio: true
      }}
      {...props}
    />
  );
};

// Safe Image Component - Completely isolated from existing styles
export const SafeImage = ({ 
  src, 
  alt, 
  width,
  height,
  objectFit = 'cover',
  className = '', 
  style = {},
  ...props 
}) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="custom"
    width={width}
    height={height}
    useWrapper={false}
    preserveAspectRatio={false}
    showSkeleton={false}
    effect="opacity"
    className={`safe-image ${className}`}
    style={{
      objectFit,
      width: width ? `${width}px` : '100%',
      height: height ? `${height}px` : 'auto',
      display: 'block',
      verticalAlign: 'top',
      ...style
    }}
    {...props}
  />
);

// Legacy Image Component - Drop-in replacement for existing <img> tags
export const LegacyImage = ({ 
  src, 
  alt = '', 
  className = '',
  style = {},
  width,
  height,
  ...props 
}) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="custom"
    useWrapper={false}
    preserveAspectRatio={false}
    showSkeleton={false}
    effect="opacity"
    threshold={50}
    className={className}
    style={style}
    width={width}
    height={height}
    {...props}
  />
);

// Advanced Image Component - Full control with all options
export const AdvancedImage = ({ 
  src, 
  alt,
  config = {},
  className = '',
  ...props 
}) => (
  <OptimizedImage
    src={src}
    alt={alt}
    type="custom"
    customConfig={config}
    className={className}
    {...props}
  />
);

// Export all components
const ImageComponents = {
  HeroImage,
  BannerImage,
  CardImage,
  AvatarImage,
  GalleryImage,
  ProductImage,
  ThumbnailImage,
  BackgroundImage,
  ResponsiveImage,
  SafeImage,
  LegacyImage,
  AdvancedImage
};

export default ImageComponents;