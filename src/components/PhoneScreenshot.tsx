import Image from "next/image";

type PhoneScreenshotProps = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
};

export default function PhoneScreenshot({
  src,
  alt,
  title,
  width,
  height,
  priority = false,
  className = "",
}: PhoneScreenshotProps) {
  return (
    <figure className={`mx-auto w-full max-w-[300px] ${className}`}>
      <div className="relative rounded-[3rem] border-[7px] border-[#2A2420] bg-[#090807] p-[6px] shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-[#FFC933]/35">
        <span
          aria-hidden="true"
          className="absolute -left-[10px] top-28 h-14 w-[5px] rounded-l bg-[#40372F]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[10px] top-36 h-20 w-[5px] rounded-r bg-[#40372F]"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[6px] z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-[#090807]"
        >
          <span className="absolute left-1/2 top-2 h-1.5 w-10 -translate-x-1/2 rounded-full bg-[#332D28]" />
          <span className="absolute right-4 top-1.5 h-2 w-2 rounded-full bg-[#1D3144]" />
        </div>
        <div className="overflow-hidden rounded-[2.35rem] bg-black">
          <Image
            src={src}
            alt={alt}
            title={title}
            width={width}
            height={height}
            className="h-auto w-full"
            priority={priority}
            quality={85}
            sizes="(max-width: 640px) 280px, 300px"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/45"
        />
      </div>
      <figcaption className="sr-only">{title}</figcaption>
    </figure>
  );
}
