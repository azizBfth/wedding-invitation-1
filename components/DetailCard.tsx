import { ReactNode } from "react";

type DetailCardProps = {
  icon: ReactNode;
  title: string;
  children: React.ReactNode;
};

export default function DetailCard({
  icon,
  title,
  children,
}: DetailCardProps) {
  return (
    <div className="glass rounded-3xl border border-amber-300/20 p-8 transition duration-300 hover:-translate-y-2 hover:border-amber-400/50">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
        {icon}
      </div>

      <h3 className="mb-4 text-2xl font-semibold text-white">
        {title}
      </h3>

      <div className="space-y-2 leading-7 text-gray-300">
        {children}
      </div>
    </div>
  );
}