import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pink-500">Maryam</h1>
        <ul className="flex gap-6 text-gray-300">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
