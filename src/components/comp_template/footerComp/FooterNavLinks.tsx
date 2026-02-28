import Link from "next/link";

export default function FooterNavLinks() {
  return (
    <div className="flex flex-col items-center gap-2 text-slate-100/90">
      <Link href="/" className="hover:text-primary">
        Home
      </Link>

      <Link href="/pessoas" className="hover:text-primary">
        Pessoas
      </Link>

      <Link href="/criancas" className="hover:text-primary">
        Crianças
      </Link>

      <Link href="/animais" className="hover:text-primary">
        Animais
      </Link>

      <Link href="/familias" className="hover:text-primary">
        Famílias
      </Link>
      <Link href="/sobre" className="hover:text-primary">
        Sobre
      </Link>
    </div>
  );
}
