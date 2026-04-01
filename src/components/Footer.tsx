import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-9 border-t border-white/[0.045]">
      <div className="max-w-7xl mx-auto px-9">
        <div className="flex items-center justify-between flex-wrap gap-[18px]">
          <Link href="#" className="flex items-center gap-2.5 no-underline">
            <div className="w-[28px] h-[28px] rounded-lg bg-gradient-to-br from-indigo-500 to-violet-400 flex items-center justify-center font-display font-extrabold text-[11px] text-white shadow-[0_4px_14px_rgba(99,102,241,0.4)]">
              DC
            </div>
            <span className="font-display font-extrabold text-[15px] tracking-[-0.02em] gt-hero">
              DevCraft
            </span>
          </Link>

          <div className="flex gap-[26px]">
            <Link
              href="#"
              className="text-[11.5px] font-bold tracking-[0.09em] uppercase text-[#3D3A52] hover:text-[#7A7894] transition-colors"
            >
              GitHub
            </Link>
            <Link
              href="#"
              className="text-[11.5px] font-bold tracking-[0.09em] uppercase text-[#3D3A52] hover:text-[#7A7894] transition-colors"
            >
              LinkedIn
            </Link>
            <Link
              href="#"
              className="text-[11.5px] font-bold tracking-[0.09em] uppercase text-[#3D3A52] hover:text-[#7A7894] transition-colors"
            >
              Twitter
            </Link>
            <Link
              href="#"
              className="text-[11.5px] font-bold tracking-[0.09em] uppercase text-[#3D3A52] hover:text-[#7A7894] transition-colors"
            >
              Dribbble
            </Link>
          </div>

          <span className="text-[12px] gt-gray">
            &copy; 2026 DevCraft Studio. Built for impact.
          </span>
        </div>
      </div>
    </footer>
  );
}
