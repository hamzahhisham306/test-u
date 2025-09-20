import React, { useState, useRef, useEffect } from 'react';
import '../../assets/style/OptimizedImage.css';

const OptimizedImage = ({
  src,
  alt = '',
  width,
  height,
  aspectRatio,
  className = '',
  objectFit = 'cover',
  lazy = true,
  placeholder,
  fallbackSrc,
  sizes,
  srcSet,
  useWrapper = true,
  priority = false,
  onLoad,
  onError,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(!lazy || priority);
  const imgRef = useRef(null);
  const wrapperRef = useRef(null);

  const calculateDimensions = () => {
    if (width && height) {
      return { width, height };
    }
    if (aspectRatio) {
      if (width) {
        return { width, height: width / aspectRatio };
      }
      if (height) {
        return { width: height * aspectRatio, height };
      }
      return { aspectRatio };
    }
    return {};
  };

  const dimensions = calculateDimensions();

  useEffect(() => {
    if (!lazy || priority || isInView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px',
        threshold: 0.1,
      }
    );

    const currentRef = wrapperRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [lazy, priority, isInView]);

  const handleLoad = (e) => {
    setIsLoaded(true);
    if (onLoad) onLoad(e);
  };

  const handleError = (e) => {
    setHasError(true);
    if (fallbackSrc && imgRef.current) {
      imgRef.current.src = fallbackSrc;
      setHasError(false);
    }
    if (onError) onError(e);
  };

  const getContainerStyle = () => {
    const baseStyle = {
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: '#f8f9fa',
    };

    if (dimensions.width && dimensions.height) {
      return {
        ...baseStyle,
        width: dimensions.width,
        height: dimensions.height,
      };
    }

    if (dimensions.aspectRatio) {
      return {
        ...baseStyle,
        aspectRatio: dimensions.aspectRatio,
        width: '100%',
      };
    }

    return {
      ...baseStyle,
      width: '100%',
      minHeight: '200px',
    };
  };

  const getImageStyle = () => {
    return {
      width: '100%',
      height: '100%',
      objectFit,
      transition: 'opacity 0.3s ease',
      opacity: isLoaded ? 1 : 0,
      position: 'absolute',
      top: 0,
      left: 0,
    };
  };

  const renderSkeleton = () => (
    <div className="optimized-image-skeleton">
      <div className="skeleton-shimmer"></div>
    </div>
  );

  const renderPlaceholder = () => {
    if (placeholder) {
      return typeof placeholder === 'string' ? (
        <img
          src={placeholder}
          alt=""
          style={{
            ...getImageStyle(),
            opacity: isLoaded ? 0 : 1,
            filter: 'blur(5px)',
            transform: 'scale(1.1)',
          }}
        />
      ) : (
        placeholder
      );
    }
    return renderSkeleton();
  };

  const imageElement = (
    <img
      ref={imgRef}
      src={isInView ? src : undefined}
      srcSet={isInView ? srcSet : undefined}
      sizes={sizes}
      alt={alt}
      style={getImageStyle()}
      onLoad={handleLoad}
      onError={handleError}
      loading={lazy && !priority ? 'lazy' : 'eager'}
      decoding="async"
      {...props}
    />
  );

  if (!useWrapper) {
    return imageElement;
  }

  return (
    <div
      ref={wrapperRef}
      className={`optimized-image-container ${className}`}
      style={getContainerStyle()}
    >
      {!isLoaded && !hasError && renderPlaceholder()}
      {isInView && imageElement}
      {hasError && !fallbackSrc && (
        <div className="optimized-image-error">
          <span>⚠️ Failed to load image</span>
        </div>
      )}
    </div>
  );
};

export default OptimizedImage;