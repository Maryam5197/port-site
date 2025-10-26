type Props = {
  title: string;
  desc: string;
};

export default function ProjectCard({ title, desc }: Props) {
  return (
    <div className="p-6 bg-gray-800 rounded-2xl hover:scale-105 transition-transform shadow-lg">
      <h3 className="text-xl font-semibold text-pink-400 mb-2">{title}</h3>
      <p className="text-gray-300">{desc}</p>
    </div>
  );
}
