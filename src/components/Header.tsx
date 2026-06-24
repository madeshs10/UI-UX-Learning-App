type HeaderProps = {
  xp: number;
};

export default function Header({ xp }: HeaderProps) {
  return (
    <div className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-extrabold">
          UI/UX Academy
        </h1>

        <p className="text-gray-500">
          Learn design through practice
        </p>
      </div>

      <div className="bg-white px-5 py-3 rounded-2xl shadow">
        <span className="font-bold text-lg">
          ⭐ {xp} XP
        </span>
      </div>
    </div>
  );
}