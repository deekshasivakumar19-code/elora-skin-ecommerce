import { useState } from 'react';
import type { ImageCropConfig } from '../types';
import { BrandMonogram } from './BrandMark';

interface ProductArtworkProps {
  imageUrl: string;
  imageCrop?: ImageCropConfig;
  name: string;
  className?: string;
  imageClassName?: string;
}

export function ProductArtwork({
  imageUrl,
  imageCrop,
  name,
  className = '',
  imageClassName = '',
}: ProductArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError || !imageUrl) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#F3EDE3] to-[#E4DACB] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <BrandMonogram variant="dark" className="w-10 h-10 mb-2 opacity-80" />
        <p className="font-serif text-sm text-[#5C554E] max-w-[180px] leading-snug">
          {name}
        </p>
      </div>
    );
  }

  const transformParts: string[] = [];
  if (imageCrop?.flipX) transformParts.push('scaleX(-1)');
  if (imageCrop?.scale && imageCrop.scale !== 1) {
    transformParts.push(`scale(${imageCrop.scale})`);
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE9E0] ${className}`}>
      <div
        className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${imageClassName}`}
      >
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          style={{
            objectPosition: imageCrop?.objectPosition ?? 'center',
            transform:
              transformParts.length > 0 ? transformParts.join(' ') : undefined,
            filter: imageCrop?.filter,
          }}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
