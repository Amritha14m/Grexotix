import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/assetUrl';

const FALLBACK_IMAGE = assetUrl('/images/photos/itformimage.png');

export default function EnquirySplitSection({
  id = 'service-enquiry',
  image,
  alt,
  label,
  description,
  width = 1672,
  height = 941,
  className = 'mt-10',
  children,
}) {
  const resolvedSrc = assetUrl(image || FALLBACK_IMAGE);
  const fallbackSrc = assetUrl(FALLBACK_IMAGE);
  const [imgSrc, setImgSrc] = useState(resolvedSrc);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setImgSrc(resolvedSrc);
    setFailed(false);
  }, [resolvedSrc]);

  const handleImageError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
      return;
    }
    setFailed(true);
  };

  return (
    <div id={id} className={`${className} grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch`}>
      <div>{children}</div>

      <div className="gx-purple-card flex flex-col overflow-hidden rounded-2xl">
        <div className="aspect-[16/10] w-full overflow-hidden bg-navy-deep lg:flex-1 lg:aspect-auto">
          {!failed ? (
            <img
              src={imgSrc}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              onError={handleImageError}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={alt}
              className="flex h-full min-h-[220px] w-full items-center justify-center bg-navy-deep px-6 text-center text-sm text-body-muted"
            >
              {label}
            </div>
          )}
        </div>
        <div className="border-t border-white/15 p-6 sm:p-7">
          <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-yellow uppercase">
            {label}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-body-muted sm:text-[16px]">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
