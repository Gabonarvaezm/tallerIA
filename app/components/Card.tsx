import Image from "next/image";

interface CardProps {
  title: string;
  imageSrc: string;
  price: string;
}

export default function Card({ title, imageSrc, price }: CardProps) {
  return (
    <div className="bg-surface rounded-md shadow-md overflow-hidden">
      <Image src={imageSrc} alt={title} width={400} height={250} className="object-cover w-full" priority />
      <div className="p-4 flex flex-col items-start">
        <h3 className="text-headline-md font-semibold text-primary mb-2">{title}</h3>
        <p className="text-body-md text-on-surface mb-4">{price}</p>
        <a
          href="#"
          className="inline-block bg-primary text-white py-2 px-4 rounded-md hover:bg-secondary transition-colors"
        >
          Reserve Now
        </a>
      </div>
    </div>
  );
}
