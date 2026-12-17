type Item = { title: string; text: string };

type Props = {
  items: readonly Item[];
  columns?: 2 | 3 | 4;
  /** Number the items (01, 02 …) — for ordered steps. */
  numbered?: boolean;
  tone?: "white" | "stone";
};

const cols = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

/** Flat soft-gray tiles: no radius, no shadow, no icons — title and text only. */
export default function FeatureList({ items, columns = 3, numbered, tone = "white" }: Props) {
  const tile = tone === "white" ? "bg-stone" : "bg-white";
  return (
    <ul className={`grid gap-2 md:gap-3 ${cols[columns]}`}>
      {items.map((item, i) => (
        <li key={item.title} className={`${tile} flex flex-col p-6 lg:p-8`}>
          {numbered && <p className="text-sm font-medium text-muted">{String(i + 1).padStart(2, "0")}</p>}
          <h3 className={`text-xl font-medium leading-tight lg:text-2xl ${numbered ? "mt-8 lg:mt-12" : ""}`}>{item.title}</h3>
          <p className="mt-3 text-base leading-normal text-charcoal">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
