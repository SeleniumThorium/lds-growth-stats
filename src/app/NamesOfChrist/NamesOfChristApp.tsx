"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { namesOfChrist, NameEntry, SourceKey } from "@/data/namesOfChrist";

const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' };

const sources: { key: SourceKey; label: string }[] = [
  { key: "ot", label: "Old Testament" },
  { key: "nt", label: "New Testament" },
  { key: "bofm", label: "Book of Mormon" },
  { key: "talmage", label: "Talmage" },
];

const featured = [
  "Jehovah", "Shiloh", "Star out of Jacob", "Immanuel", "Wonderful",
  "Counselor", "Prince of Peace", "Lamb of God", "Good Shepherd",
  "Bread of life", "True vine", "Alpha and Omega", "Founder of peace",
  "Keeper of the gate", "King of kings",
];

const bookSlugs: Record<string, string> = {
  Genesis: "gen", Exodus: "ex", Numbers: "num", Deuteronomy: "deut",
  Joshua: "josh", "2 Samuel": "2-sam", Job: "job", Psalm: "ps",
  Proverbs: "prov", Isaiah: "isa", Jeremiah: "jer", Ezekiel: "ezek",
  Daniel: "dan", Micah: "micah", Haggai: "hag", Zechariah: "zech",
  Malachi: "mal",
  Matthew: "matt", Mark: "mark", Luke: "luke", John: "john", Acts: "acts",
  Romans: "rom", "1 Corinthians": "1-cor", "2 Corinthians": "2-cor",
  Ephesians: "eph", Colossians: "col", "2 Thessalonians": "2-thes",
  "1 Timothy": "1-tim", "2 Timothy": "2-tim", Titus: "titus",
  Hebrews: "heb", James: "james", "1 Peter": "1-pet", "2 Peter": "2-pet",
  "1 John": "1-jn", "2 John": "2-jn", Revelation: "rev",
  "1 Nephi": "1-ne", "2 Nephi": "2-ne", Jacob: "jacob", Mosiah: "mosiah",
  Alma: "alma", Helaman: "hel", "3 Nephi": "3-ne", Ether: "ether",
  Moroni: "moro",
};

/** Build a churchofjesuschrist.org URL for a reference like "2 Nephi 19:6". */
function scriptureUrl(volume: string, reference: string): string {
  const base = "https://www.churchofjesuschrist.org/study/scriptures";
  const match = reference.match(/^(.+) (\d+):(\d+)$/);
  const slug = match && bookSlugs[match[1]];
  if (!match || !slug) return `${base}?lang=eng`;
  return `${base}/${volume}/${slug}/${match[2]}?lang=eng&id=p${match[3]}#p${match[3]}`;
}

const allEntries = namesOfChrist.flatMap((c) => c.groups.flat());
const rootCount = namesOfChrist.reduce((n, c) => n + c.groups.length, 0);

function matches(entry: NameEntry, source: SourceKey | null, query: string) {
  if (source && !entry[source]) return false;
  if (!query) return true;
  return [entry.name, entry.ot, entry.nt, entry.bofm]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(query);
}

export function NamesOfChristApp() {
  const [source, setSource] = useState<SourceKey | null>(null);
  const [search, setSearch] = useState("");

  const visible = useMemo(() => {
    const query = search.trim().toLowerCase();
    return namesOfChrist
      .map((c) => {
        const groups = c.groups
          .map((g) => g.filter((e) => matches(e, source, query)))
          .filter((g) => g.length > 0);
        return { title: c.title, groups, count: groups.flat().length };
      })
      .filter((c) => c.count > 0);
  }, [source, search]);

  const shown = visible.reduce((n, c) => n + c.count, 0);

  const filterClass = (active: boolean) =>
    `min-h-[44px] px-4 rounded-md border text-[15px] font-semibold transition-colors ${
      active
        ? "bg-[#6b1230] border-[#6b1230] text-white"
        : "border-[#735660] dark:border-[#c9a9b0] hover:border-[#6b1230] dark:hover:border-white"
    }`;

  return (
    <main className="min-h-screen bg-white dark:bg-[#1b0a10] text-[#2a1118] dark:text-[#f6e9ea]">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;700&display=swap"
      />
      <header className="bg-[#6b1230] text-white px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="text-sm text-[#f4c6cf] hover:text-white transition-colors mb-5 inline-block"
          >
            &larr; Back to SeleniumThorium Development
          </Link>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight" style={serif}>
            {allEntries.length} names and titles of Jesus Christ
          </h1>
          <p
            className="mt-4 text-[22px] sm:text-3xl leading-tight font-medium text-[#f4c6cf]"
            style={serif}
          >
            {featured.map((name, i) => (
              <span key={name}>
                <span className={i % 3 === 0 ? "font-bold text-white" : ""}>{name}</span>
                {i < featured.length - 1 && ", "}
              </span>
            ))}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed">
            They gather into {rootCount} root names. Each scripture title was
            matched to the wording of the verse shown, and each Talmage title to
            the text of <i>Jesus the Christ</i>. References are examples, not
            every occurrence.
          </p>
        </div>
      </header>

      <div className="max-w-[calc(64rem+3rem)] mx-auto px-6 pt-6 pb-14">
        <label htmlFor="names-search" className="block mb-1">
          Search a name or verse
        </label>
        <input
          id="names-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Shepherd, Isaiah 9, Helaman"
          className="w-full h-12 px-4 text-base rounded-md border border-[#735660] dark:border-[#c9a9b0] bg-transparent placeholder:text-[#735660] dark:placeholder:text-[#c9a9b0]"
        />
        <div className="flex flex-wrap gap-2 my-3">
          <button
            type="button"
            aria-pressed={source === null}
            onClick={() => setSource(null)}
            className={filterClass(source === null)}
          >
            All
          </button>
          {sources.map((s) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={source === s.key}
              onClick={() => setSource(s.key)}
              className={filterClass(source === s.key)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p role="status" className="text-[#735660] dark:text-[#c9a9b0]">
          {shown > 0
            ? `${shown} ${shown === 1 ? "title" : "titles"} shown`
            : "No titles match. Try a shorter word."}
        </p>

        {visible.map((category) => (
          <section key={category.title} className="mt-10">
            <h2
              className="text-[32px] leading-tight font-bold text-[#6b1230] dark:text-[#ff9fb4] mb-1"
              style={serif}
            >
              {category.title}{" "}
              <span className="font-sans text-[15px] font-normal text-[#735660] dark:text-[#c9a9b0]">
                {category.count}
              </span>
            </h2>
            {category.groups.map((group) => (
              <div
                key={group[0].name}
                className="border-t border-[#e6d5d9] dark:border-[#472330] py-3"
              >
                {group.map((entry, i) => (
                  <div key={entry.name} className="grid grid-cols-[5fr_7fr] gap-4 py-1">
                    <span
                      className={i === 0 ? "text-[23px] leading-tight font-bold" : ""}
                      style={i === 0 ? serif : undefined}
                    >
                      {entry.name}
                    </span>
                    <span className="flex flex-wrap gap-x-3 text-sm leading-6 text-[#735660] dark:text-[#c9a9b0]">
                      {(["ot", "nt", "bofm"] as const).map((volume) => {
                        const reference = entry[volume];
                        return reference ? (
                          <a
                            key={volume}
                            href={scriptureUrl(volume, reference)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-[#735660]/40 underline-offset-2 hover:text-[#6b1230] dark:hover:text-white"
                          >
                            {reference}
                          </a>
                        ) : null;
                      })}
                      {entry.talmage && <span>Talmage</span>}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </section>
        ))}

        <section className="mt-12 pt-6 border-t border-[#e6d5d9] dark:border-[#472330]">
          <h2
            className="text-[32px] leading-tight font-bold text-[#6b1230] dark:text-[#ff9fb4]"
            style={serif}
          >
            How this was counted
          </h2>
          <ul className="mt-3 pl-5 list-disc space-y-2 max-w-2xl leading-relaxed">
            <li>
              A title counts separately when its wording adds something, so Lamb
              and Lamb of God are two. Spelling differences and simple pairings
              such as &ldquo;Lord and Savior&rdquo; are not extra entries.
            </li>
            <li>
              Old Testament titles of Jehovah are included on the Latter-day
              Saint understanding that Jehovah is the premortal Christ. Readers
              from other traditions would assign many of these to the Father or
              the Godhead.
            </li>
            <li>
              Some entries are prophetic or symbolic readings, such as Nail in a
              sure place, spoken of Eliakim, and David their king.
            </li>
            <li>
              Left out because Latter-day Saint teaching applies them elsewhere:
              Ancient of days (Adam), Man of Holiness (the Father), and the stone
              cut out without hands (the kingdom of God).
            </li>
            <li>
              The Bible text is the King James Version. A Talmage mark means he
              uses the title of Christ or quotes a verse that does.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
