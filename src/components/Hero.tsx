import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 bg-gray-900 text-white">
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={60}
        height={128}
        className="rounded-full mb-6 border-4 border-pink-500 shadow-lg"
      />
      <h1 className="text-5xl font-bold mb-3 text-pink-400 animate-pulse">
        Maryam Mumtaz
      </h1>
      <p className="text-lg text-gray-300 mb-8">
        Front-End Developer | Designer | Creator
      </p>
      <a
        href="/projects"
        className="px-6 py-3 bg-pink-600 hover:bg-pink-700 rounded-xl text-white font-medium"
      >
        View Projects
      </a>
    </section>
  );
}