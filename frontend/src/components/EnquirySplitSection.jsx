export default function EnquirySplitSection({
  id = 'service-enquiry',
  image,
  alt,
  label,
  description,
  className = 'mt-10',
  children,
}) {
  return (
    <div id={id} className={`${className} grid scroll-mt-24 grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch`}>
      <div>{children}</div>

      <div className="gx-purple-card flex flex-col overflow-hidden rounded-2xl">
        <div className="aspect-[16/10] w-full overflow-hidden lg:flex-1 lg:aspect-auto">
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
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
