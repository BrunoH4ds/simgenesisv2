import Link from "next/link";
import { usePathname } from "next/navigation";

interface LinksTabProps {
  isMobile?: boolean;
}

export default function LinksTab({ isMobile = false }: LinksTabProps) {
  const pathname = usePathname();

  const baseLink =
    "px-5 py-3 rounded-lg transition-colors duration-200 font-medium";

  const active = "bg-primary text-slate-50";

  const inactive = "text-slate-100/90 hover:text-slate-50 hover:bg-accent";

  return (
    <ul
      className={`${
        isMobile
          ? "flex flex-1 flex-col gap-8 items-center"
          : "flex items-center gap-3"
      }`}
    >
      <li>
        <Link
          href="/"
          className={`${baseLink} ${pathname === "/" ? active : inactive}`}
        >
          Home
        </Link>
      </li>

      <li>
        <Link
          href="/pessoas"
          className={`${baseLink} ${
            pathname === "/pessoas" ? active : inactive
          }`}
        >
          Pessoas
        </Link>
      </li>

      <li>
        <Link
          href="/criancas"
          className={`${baseLink} ${
            pathname === "/criancas" ? active : inactive
          }`}
        >
          Crianças
        </Link>
      </li>

      <li>
        <Link
          href="/animais"
          className={`${baseLink} ${
            pathname === "/animais" ? active : inactive
          }`}
        >
          Animais
        </Link>
      </li>

      <li>
        <Link
          href="/familias"
          className={`${baseLink} ${
            pathname === "/familias" ? active : inactive
          }`}
        >
          Famílias
        </Link>
      </li>
      {!isMobile && <span className="text-slate-50">|</span>}
      <li>
        <Link
          href="/sobre"
          className={`${baseLink} ${pathname === "/sobre" ? active : inactive}`}
        >
          Sobre
        </Link>
      </li>
    </ul>
  );
}
