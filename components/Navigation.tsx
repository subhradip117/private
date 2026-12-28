const links = [["home", "Birthday"], ["memories", "Memories"], ["notes", "Notes"], ["letter", "Letter"], ["wish", "Wish"]];
export default function Navigation() {
  return (
    <nav aria-label="Sections" className="sticky top-0 z-30 flex justify-center gap-1 bg-ivory/90 p-2 font-hand text-xl backdrop-blur">
      {links.map(([id, label]) => <a key={id} href={`#${id}`} className="px-2 hover:text-rose">{label}</a>)}
    </nav>
  );
}
