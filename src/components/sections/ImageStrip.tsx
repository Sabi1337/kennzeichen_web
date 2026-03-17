import Image from 'next/image';

type ImageStripProps = {
  src: string;
  alt?: string;
  className?: string;
  overlay?: boolean;
  children?: React.ReactNode;
};

export default function ImageStrip({ src, alt = '', className = '', overlay = true, children }: ImageStripProps) {
  return (
    <section className={`relative overflow-hidden ${className}`}>
      <div className="relative aspect-[21/9] w-full min-h-[200px] sm:min-h-[280px]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {overlay && (
          <div className="absolute inset-0 bg-sage-950/40" />
        )}
        {children && (
          <div className="absolute inset-0 flex items-end justify-center pb-12 sm:pb-16">
            <div className="mx-auto max-w-4xl px-4 text-center">
              {children}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
