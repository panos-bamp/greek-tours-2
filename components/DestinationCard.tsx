import Link from "next/link";
import Image from "next/image";

interface DestinationCardProps {
  image: string;
  title: string;
  subtitle: string;
  link: string;
}

export default function DestinationCard({ image, title, subtitle, link }: DestinationCardProps) {
  return (
    <Link href={link} className="destination-card group">
      <div className="relative h-48 md:h-56">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-lg md:text-xl font-bold mb-1">{title}</h3>
          <p className="text-sm text-white/90">{subtitle}</p>
        </div>
      </div>
    </Link>
  );
}
