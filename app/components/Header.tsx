import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-obsidian text-white py-4">
      <div className="container-rrw flex items-center justify-between">
        <h1 className="text-display-xl font-bold">RRW Luxury Rental</h1>
        <nav className="flex gap-6 text-label-caps">
          <Link href="#" className="hover:text-electric transition-colors">Home</Link>
          <Link href="#services" className="hover:text-electric transition-colors">Services</Link>
          <Link href="#fleet" className="hover:text-electric transition-colors">Fleet</Link>
          <Link href="#contact" className="hover:text-electric transition-colors">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
