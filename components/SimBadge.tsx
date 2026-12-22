import { IconFlask } from "@tabler/icons-react";

export default function SimBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-[30px] shrink-0 items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-3 text-[13px] font-semibold text-white ${className}`}
    >
      <IconFlask size={15} className="text-lime" />
      Data simulasi
    </span>
  );
}
