export type SourceKey = "ot" | "nt" | "bofm" | "talmage";

export interface NameEntry {
  name: string;
  /** One example verse per scripture source; not every occurrence. */
  ot?: string;
  nt?: string;
  bofm?: string;
  /** True when Talmage uses the title of Christ, or quotes a verse that does. */
  talmage?: boolean;
}

export interface NameCategory {
  title: string;
  /** Each group is one root name followed by its variants. */
  groups: NameEntry[][];
}

/**
 * Names and titles of Jesus Christ in the Old Testament and New Testament (KJV),
 * the Book of Mormon, and James E. Talmage's "Jesus the Christ".
 * The wording of each entry was matched against the text of the verse cited.
 */
export const namesOfChrist: NameCategory[] = [
  {
    title: "Personal names and Messianic titles",
    groups: [
      [
        { name: "Jesus", nt: "Matthew 1:21", bofm: "2 Nephi 31:10", talmage: true },
        { name: "Jesus Christ", nt: "Matthew 1:1", bofm: "2 Nephi 25:19", talmage: true },
        { name: "Christ Jesus", nt: "Romans 8:1", bofm: "Alma 5:44", talmage: true },
        { name: "Lord Jesus", nt: "Acts 7:59", bofm: "Moroni 6:6", talmage: true },
        { name: "Lord Jesus Christ", nt: "Acts 11:17", bofm: "Mosiah 3:12", talmage: true },
        { name: "Jesus of Nazareth", nt: "John 1:45", talmage: true },
        { name: "Jesus the Christ", talmage: true },
        { name: "Jesus of Galilee", nt: "Matthew 26:69", talmage: true },
      ],
      [
        { name: "Christ", nt: "Matthew 16:16", bofm: "2 Nephi 10:3", talmage: true },
        { name: "The Lord's Christ", nt: "Luke 2:26", talmage: true },
        { name: "Christ of God", nt: "Luke 9:20", talmage: true },
        { name: "Christ the Lord", nt: "Luke 2:11", bofm: "Mosiah 16:15", talmage: true },
        { name: "Christ the Son", bofm: "Alma 11:44" },
        { name: "Christ, a King", nt: "Luke 23:2", talmage: true },
        { name: "Christ Child", talmage: true },
      ],
      [
        { name: "Messiah", ot: "Daniel 9:25", nt: "John 1:41", bofm: "1 Nephi 1:19", talmage: true },
        { name: "Messiah the Prince", ot: "Daniel 9:25" },
        { name: "Holy Messiah", bofm: "2 Nephi 2:6" },
        { name: "True Messiah", bofm: "2 Nephi 1:10" },
        { name: "Messiah of Israel", talmage: true },
        { name: "King Messiah", talmage: true },
      ],
      [
        { name: "Anointed", ot: "Psalm 2:2", nt: "Acts 4:27", talmage: true },
        { name: "Anointed of God", talmage: true },
      ],
      [
        { name: "Immanuel / Emmanuel", ot: "Isaiah 7:14", nt: "Matthew 1:23", bofm: "2 Nephi 18:8", talmage: true },
      ],
      [
        { name: "Shiloh", ot: "Genesis 49:10", talmage: true },
      ],
      [
        { name: "Nazarene", nt: "Matthew 2:23", talmage: true },
      ],
      [
        { name: "Galilean", nt: "Luke 23:6", talmage: true },
      ],
    ],
  },
  {
    title: "Jehovah and divine names",
    groups: [
      [
        { name: "Jehovah", ot: "Exodus 6:3", bofm: "Moroni 10:34", talmage: true },
        { name: "Lord Jehovah", ot: "Isaiah 12:2", bofm: "2 Nephi 22:2" },
        { name: "Jah", ot: "Psalm 68:4" },
      ],
      [
        { name: "I Am", ot: "Exodus 3:14", nt: "John 8:58", talmage: true },
        { name: "I Am That I Am", ot: "Exodus 3:14", talmage: true },
      ],
      [
        { name: "Lord", ot: "Psalm 110:1", nt: "John 13:13", bofm: "1 Nephi 10:14", talmage: true },
        { name: "Lord God", ot: "Genesis 2:4", bofm: "2 Nephi 1:5" },
        { name: "Lord God Almighty", nt: "Revelation 15:3", bofm: "2 Nephi 9:46" },
        { name: "Lord God Omnipotent", nt: "Revelation 19:6", bofm: "Mosiah 3:21" },
        { name: "Lord Omnipotent", bofm: "Mosiah 3:5" },
        { name: "Lord of Hosts", ot: "Isaiah 6:3", bofm: "1 Nephi 20:2", talmage: true },
        { name: "Lord God of Hosts", ot: "Isaiah 3:15", bofm: "2 Nephi 13:15" },
        { name: "Lord God of Israel", ot: "Exodus 5:1", talmage: true },
        { name: "Lord God of the holy prophets", nt: "Revelation 22:6" },
        { name: "Lord of all", nt: "Acts 10:36" },
        { name: "Lord of glory", nt: "1 Corinthians 2:8" },
        { name: "Lord of peace", nt: "2 Thessalonians 3:16" },
        { name: "Lord of Sabaoth", nt: "James 5:4" },
        { name: "Lord of lords", ot: "Deuteronomy 10:17", nt: "Revelation 19:16", talmage: true },
        { name: "Lord of the dead and living", nt: "Romans 14:9" },
        { name: "Lord from heaven", nt: "1 Corinthians 15:47" },
        { name: "Lord of the sabbath", nt: "Mark 2:28", talmage: true },
        { name: "Lord of the harvest", nt: "Matthew 9:38", talmage: true },
        { name: "Lord of the vineyard", bofm: "Jacob 5:8" },
        { name: "Lord of Life", talmage: true },
        { name: "Lord our God", ot: "Deuteronomy 6:4", bofm: "1 Nephi 2:7", talmage: true },
        { name: "The Lord Our Righteousness", ot: "Jeremiah 23:6" },
        { name: "Lord strong and mighty", ot: "Psalm 24:8" },
        { name: "Resurrected / Risen Lord", talmage: true },
      ],
      [
        { name: "God", ot: "Isaiah 45:22", nt: "John 20:28", bofm: "2 Nephi 1:22", talmage: true },
        { name: "God Almighty", ot: "Genesis 17:1", bofm: "Jacob 2:10", talmage: true },
        { name: "Mighty God", ot: "Isaiah 9:6", bofm: "2 Nephi 6:17", talmage: true },
        { name: "Great God", nt: "Titus 2:13" },
        { name: "Holy God", ot: "Joshua 24:19", bofm: "2 Nephi 9:39" },
        { name: "Living God", ot: "Jeremiah 10:10" },
        { name: "True God", ot: "Jeremiah 10:10", nt: "1 John 5:20" },
        { name: "True and living God", bofm: "1 Nephi 17:30" },
        { name: "Eternal God", ot: "Deuteronomy 33:27", bofm: "1 Nephi 12:18" },
        { name: "Everlasting God", ot: "Isaiah 40:28", bofm: "1 Nephi 15:15" },
        { name: "Just God", ot: "Isaiah 45:21" },
        { name: "God of Israel", ot: "Exodus 24:10", bofm: "1 Nephi 19:7", talmage: true },
        { name: "God of Abraham, Isaac, and Jacob", ot: "Exodus 3:6", bofm: "1 Nephi 19:10", talmage: true },
        { name: "God of Jacob", ot: "Isaiah 2:3", bofm: "2 Nephi 12:3", talmage: true },
        { name: "God of nature", bofm: "1 Nephi 19:12" },
        { name: "God of miracles", bofm: "2 Nephi 27:23" },
        { name: "God of the whole earth", ot: "Isaiah 54:5", bofm: "3 Nephi 11:14", talmage: true },
        { name: "God of truth", ot: "Deuteronomy 32:4", bofm: "Ether 3:12", talmage: true },
        { name: "God of the land", bofm: "Ether 2:12" },
        { name: "God of the living", nt: "Matthew 22:32" },
        { name: "God of gods", ot: "Deuteronomy 10:17" },
        { name: "God of glory", ot: "Psalm 29:3", nt: "Acts 7:2" },
        { name: "God of my salvation", ot: "Psalm 18:46" },
        { name: "God blessed for ever", nt: "Romans 9:5" },
        { name: "God manifest in the flesh", nt: "1 Timothy 3:16" },
        { name: "God with us", nt: "Matthew 1:23", talmage: true },
      ],
      [
        { name: "Almighty", ot: "Job 37:23", nt: "Revelation 1:8", bofm: "2 Nephi 23:6", talmage: true },
      ],
      [
        { name: "Most High", ot: "Psalm 91:1", bofm: "2 Nephi 24:14" },
        { name: "Most High God", ot: "Genesis 14:18", bofm: "Alma 26:14", talmage: true },
      ],
      [
        { name: "Supreme Being", bofm: "Alma 11:22" },
      ],
      [
        { name: "Great Spirit", bofm: "Alma 18:2" },
      ],
      [
        { name: "Self-existent One", talmage: true },
        { name: "The Eternal One", talmage: true },
      ],
      [
        { name: "Alpha and Omega", nt: "Revelation 1:8", bofm: "3 Nephi 9:18", talmage: true },
        { name: "The First and the Last", ot: "Isaiah 44:6", nt: "Revelation 1:17", bofm: "1 Nephi 20:12" },
        { name: "The Beginning and the End", nt: "Revelation 22:13", bofm: "3 Nephi 9:18" },
        { name: "Beginning of the creation of God", nt: "Revelation 3:14" },
      ],
      [
        { name: "Him which is, and was, and is to come", nt: "Revelation 1:8" },
      ],
    ],
  },
  {
    title: "The Holy and Righteous One",
    groups: [
      [
        { name: "Holy One", ot: "Psalm 16:10", nt: "Acts 2:27", bofm: "2 Nephi 2:10", talmage: true },
        { name: "Holy One of Israel", ot: "Isaiah 43:3", bofm: "1 Nephi 19:14", talmage: true },
        { name: "Holy One of Jacob", ot: "Isaiah 29:23", bofm: "2 Nephi 27:34" },
        { name: "Holy One of God", nt: "Mark 1:24", talmage: true },
        { name: "That holy thing", nt: "Luke 1:35" },
        { name: "The Most Holy", ot: "Daniel 9:24" },
      ],
      [
        { name: "The Just One", nt: "Acts 7:52", talmage: true },
        { name: "Jesus Christ the Righteous", nt: "1 John 2:1" },
        { name: "Righteous Servant", ot: "Isaiah 53:11", bofm: "Mosiah 14:11" },
        { name: "Righteous Judge", nt: "2 Timothy 4:8" },
      ],
      [
        { name: "Mighty One of Israel", ot: "Isaiah 30:29", bofm: "1 Nephi 22:12" },
        { name: "Mighty One of Jacob", ot: "Isaiah 49:26", bofm: "1 Nephi 21:26" },
        { name: "Mightier One", nt: "Matthew 3:11", talmage: true },
      ],
      [
        { name: "Elect / Chosen of God", ot: "Isaiah 42:1", nt: "1 Peter 2:6", talmage: true },
      ],
      [
        { name: "He that is holy, he that is true", nt: "Revelation 3:7" },
      ],
      [
        { name: "Faithful and True", nt: "Revelation 19:11" },
      ],
      [
        { name: "The Amen", nt: "Revelation 3:14" },
      ],
      [
        { name: "Undefiled, separate from sinners", nt: "Hebrews 7:26" },
      ],
    ],
  },
  {
    title: "Sonship",
    groups: [
      [
        { name: "Son", ot: "Psalm 2:12", nt: "John 3:35", bofm: "2 Nephi 31:13", talmage: true },
        { name: "Son of God", ot: "Daniel 3:25", nt: "Matthew 14:33", bofm: "1 Nephi 10:17", talmage: true },
        { name: "Son of the living God", nt: "Matthew 16:16", bofm: "2 Nephi 31:16", talmage: true },
        { name: "Son of the Most High God", nt: "Mark 5:7", bofm: "1 Nephi 11:6" },
        { name: "Son of the Highest", nt: "Luke 1:32", talmage: true },
        { name: "Son of the Blessed", nt: "Mark 14:61" },
        { name: "Son of the Eternal Father", bofm: "1 Nephi 11:21" },
        { name: "Son of the everlasting God", bofm: "1 Nephi 11:32" },
        { name: "Son of the Father", nt: "2 John 1:3" },
        { name: "Son of Righteousness", bofm: "Ether 9:22" },
        { name: "Son over his own house", nt: "Hebrews 3:6" },
        { name: "Beloved Son", nt: "Matthew 3:17", bofm: "2 Nephi 31:11", talmage: true },
        { name: "Well Beloved", ot: "Isaiah 5:1", bofm: "Helaman 5:47", talmage: true },
        { name: "Beloved", nt: "Ephesians 1:6", bofm: "2 Nephi 31:15" },
      ],
      [
        { name: "Only Begotten", nt: "John 1:14", talmage: true },
        { name: "Only Begotten Son", nt: "John 3:16", bofm: "Jacob 4:5", talmage: true },
        { name: "Only Begotten of the Father", nt: "John 1:14", bofm: "2 Nephi 25:12", talmage: true },
      ],
      [
        { name: "Firstborn", ot: "Psalm 89:27", nt: "Hebrews 1:6", talmage: true },
        { name: "Firstborn of every creature", nt: "Colossians 1:15" },
        { name: "Firstborn among many brethren", nt: "Romans 8:29" },
        { name: "Firstborn from the dead", nt: "Colossians 1:18" },
        { name: "First begotten of the dead", nt: "Revelation 1:5" },
      ],
      [
        { name: "Firstfruits of them that slept", nt: "1 Corinthians 15:20" },
      ],
      [
        { name: "Heir of all things", nt: "Hebrews 1:2" },
        { name: "The Heir", nt: "Matthew 21:38" },
      ],
      [
        { name: "Image of the invisible God", nt: "Colossians 1:15" },
      ],
      [
        { name: "Express image of his person", nt: "Hebrews 1:3" },
      ],
      [
        { name: "Brightness of his glory", nt: "Hebrews 1:3" },
      ],
      [
        { name: "Child", ot: "Isaiah 9:6", nt: "Matthew 2:11", bofm: "2 Nephi 19:6", talmage: true },
        { name: "Holy Child", nt: "Acts 4:27", bofm: "Moroni 8:3", talmage: true },
        { name: "Babe of Bethlehem", nt: "Luke 2:16", talmage: true },
        { name: "Child of Prophecy", talmage: true },
      ],
    ],
  },
  {
    title: "Human lineage",
    groups: [
      [
        { name: "Son of Man", ot: "Daniel 7:13", nt: "Matthew 8:20", talmage: true },
      ],
      [
        { name: "Man", nt: "John 19:5", bofm: "3 Nephi 11:8", talmage: true },
        { name: "The man Christ Jesus", nt: "1 Timothy 2:5" },
        { name: "The second man", nt: "1 Corinthians 15:47" },
        { name: "Man of sorrows", ot: "Isaiah 53:3", bofm: "Mosiah 14:3", talmage: true },
      ],
      [
        { name: "Last Adam", nt: "1 Corinthians 15:45" },
      ],
      [
        { name: "Seed of the woman", ot: "Genesis 3:15", talmage: true },
        { name: "Seed of Abraham", nt: "Hebrews 2:16" },
        { name: "Seed of David", nt: "John 7:42", talmage: true },
      ],
      [
        { name: "Son of David", nt: "Matthew 9:27", talmage: true },
        { name: "Son of Abraham", nt: "Matthew 1:1" },
        { name: "Offspring of David", nt: "Revelation 22:16" },
        { name: "Son of Joseph", nt: "John 1:45", talmage: true },
        { name: "Son of Mary", nt: "Mark 6:3", talmage: true },
      ],
      [
        { name: "Carpenter", nt: "Mark 6:3", talmage: true },
        { name: "The carpenter's son", nt: "Matthew 13:55", talmage: true },
      ],
      [
        { name: "Branch", ot: "Zechariah 6:12", talmage: true },
        { name: "Righteous Branch", ot: "Jeremiah 23:5" },
      ],
      [
        { name: "Root of Jesse", ot: "Isaiah 11:10", nt: "Romans 15:12", bofm: "2 Nephi 21:10" },
        { name: "Root of David", nt: "Revelation 5:5" },
        { name: "Rod out of the stem of Jesse", ot: "Isaiah 11:1", bofm: "2 Nephi 21:1" },
      ],
      [
        { name: "Lion of the tribe of Judah", nt: "Revelation 5:5" },
      ],
      [
        { name: "Sceptre out of Israel", ot: "Numbers 24:17" },
      ],
    ],
  },
  {
    title: "King and ruler",
    groups: [
      [
        { name: "King", ot: "Zechariah 9:9", nt: "John 18:37", bofm: "2 Nephi 16:5", talmage: true },
        { name: "King of kings", nt: "Revelation 19:16", talmage: true },
        { name: "King of the Jews", nt: "Matthew 2:2", talmage: true },
        { name: "King of Israel", ot: "Isaiah 44:6", nt: "John 1:49", talmage: true },
        { name: "King of glory", ot: "Psalm 24:7" },
        { name: "Great King", ot: "Psalm 47:2" },
        { name: "King of nations", ot: "Jeremiah 10:7" },
        { name: "King of saints", nt: "Revelation 15:3" },
        { name: "King of heaven", ot: "Daniel 4:37", bofm: "2 Nephi 10:14" },
        { name: "King over all the earth", ot: "Zechariah 14:9" },
        { name: "King eternal, immortal, invisible", nt: "1 Timothy 1:17" },
        { name: "Everlasting King", ot: "Jeremiah 10:10" },
      ],
      [
        { name: "Prince", ot: "Ezekiel 34:24", nt: "Acts 5:31", talmage: true },
        { name: "Prince of Peace", ot: "Isaiah 9:6", bofm: "2 Nephi 19:6", talmage: true },
        { name: "Prince of life", nt: "Acts 3:15" },
        { name: "Prince of princes", ot: "Daniel 8:25" },
        { name: "Prince of the kings of the earth", nt: "Revelation 1:5" },
      ],
      [
        { name: "Only Potentate", nt: "1 Timothy 6:15" },
      ],
      [
        { name: "Governor", ot: "Psalm 22:28", nt: "Matthew 2:6", talmage: true },
      ],
      [
        { name: "Ruler in Israel", ot: "Micah 5:2" },
      ],
      [
        { name: "Leader and commander to the people", ot: "Isaiah 55:4" },
      ],
      [
        { name: "Captain of the Lord's host", ot: "Joshua 5:14" },
        { name: "Captain of their salvation", nt: "Hebrews 2:10" },
      ],
      [
        { name: "Lawgiver", ot: "Isaiah 33:22", nt: "James 4:12", talmage: true },
        { name: "The law, and the light", bofm: "3 Nephi 15:9" },
      ],
      [
        { name: "Judge", ot: "Isaiah 33:22", nt: "Acts 10:42", bofm: "Moroni 10:34", talmage: true },
        { name: "Eternal Judge", bofm: "Moroni 10:34", talmage: true },
        { name: "Judge of quick and dead", nt: "Acts 10:42" },
        { name: "Judge of all the earth", ot: "Genesis 18:25" },
        { name: "Judge of Israel", ot: "Micah 5:1" },
      ],
      [
        { name: "David their king", ot: "Jeremiah 30:9" },
      ],
    ],
  },
  {
    title: "Savior and Redeemer",
    groups: [
      [
        { name: "Savior", ot: "Isaiah 43:11", nt: "Luke 2:11", bofm: "2 Nephi 31:13", talmage: true },
        { name: "Savior of the world", nt: "John 4:42", bofm: "1 Nephi 10:4", talmage: true },
        { name: "Savior of all men", nt: "1 Timothy 4:10" },
        { name: "Savior of the body", nt: "Ephesians 5:23" },
        { name: "Savior Jesus Christ", nt: "2 Peter 1:1", bofm: "3 Nephi 5:20" },
      ],
      [
        { name: "Redeemer", ot: "Job 19:25", bofm: "1 Nephi 10:6", talmage: true },
        { name: "Redeemer of Israel", ot: "Isaiah 49:7", bofm: "1 Nephi 21:7" },
        { name: "Redeemer of the world", bofm: "1 Nephi 10:5", talmage: true },
      ],
      [
        { name: "Deliverer", ot: "Psalm 18:2", nt: "Romans 11:26", talmage: true },
      ],
      [
        { name: "Mediator", nt: "1 Timothy 2:5", bofm: "2 Nephi 2:28", talmage: true },
        { name: "Mediator of the new covenant", nt: "Hebrews 12:24" },
      ],
      [
        { name: "Advocate", nt: "1 John 2:1" },
      ],
      [
        { name: "Salvation", ot: "Isaiah 12:2", nt: "Luke 2:30", bofm: "2 Nephi 22:2" },
        { name: "Horn of salvation", ot: "Psalm 18:2", nt: "Luke 1:69" },
        { name: "Author of eternal salvation", nt: "Hebrews 5:9" },
      ],
      [
        { name: "Author and finisher of our faith", nt: "Hebrews 12:2" },
      ],
      [
        { name: "Consolation of Israel", nt: "Luke 2:25", talmage: true },
      ],
      [
        { name: "Desire of all nations", ot: "Haggai 2:7" },
      ],
      [
        { name: "Hope of Israel", ot: "Jeremiah 14:8" },
        { name: "Our hope", nt: "1 Timothy 1:1" },
        { name: "Hope of glory", nt: "Colossians 1:27" },
      ],
      [
        { name: "Physician", nt: "Luke 4:23", talmage: true },
        { name: "Physician of souls", talmage: true },
        { name: "Healer", talmage: true },
      ],
      [
        { name: "Resurrection and the life", nt: "John 11:25", talmage: true },
      ],
      [
        { name: "Forerunner", nt: "Hebrews 6:20" },
      ],
      [
        { name: "Surety of a better testament", nt: "Hebrews 7:22" },
      ],
      [
        { name: "Founder of peace", bofm: "Mosiah 15:18" },
      ],
      [
        { name: "Our peace", nt: "Ephesians 2:14" },
      ],
      [
        { name: "Victor", talmage: true },
      ],
      [
        { name: "The Resurrector", talmage: true },
      ],
    ],
  },
  {
    title: "Atoning sacrifice",
    groups: [
      [
        { name: "Lamb", nt: "Revelation 5:12", bofm: "1 Nephi 13:35", talmage: true },
        { name: "Lamb of God", nt: "John 1:29", bofm: "1 Nephi 10:10", talmage: true },
        { name: "Lamb without blemish", nt: "1 Peter 1:19" },
        { name: "Lamb slain from the foundation of the world", nt: "Revelation 13:8" },
      ],
      [
        { name: "Our passover", nt: "1 Corinthians 5:7" },
      ],
      [
        { name: "Propitiation for our sins", nt: "1 John 2:2" },
      ],
      [
        { name: "Ransom", nt: "1 Timothy 2:6" },
      ],
      [
        { name: "Offering and sacrifice to God", nt: "Ephesians 5:2" },
        { name: "Great and last sacrifice", bofm: "Alma 34:10" },
      ],
      [
        { name: "The Crucified", talmage: true },
      ],
      [
        { name: "Testator", nt: "Hebrews 9:16" },
      ],
      [
        { name: "Gift of God", nt: "John 4:10" },
        { name: "Unspeakable gift", nt: "2 Corinthians 9:15" },
      ],
    ],
  },
  {
    title: "Priest, prophet, servant and teacher",
    groups: [
      [
        { name: "High Priest", nt: "Hebrews 3:1" },
        { name: "Great High Priest", nt: "Hebrews 4:14", talmage: true },
        { name: "High priest of good things to come", nt: "Hebrews 9:11" },
        { name: "Merciful and faithful high priest", nt: "Hebrews 2:17" },
        { name: "Priest for ever after the order of Melchizedek", ot: "Psalm 110:4", nt: "Hebrews 7:17" },
      ],
      [
        { name: "Apostle of our profession", nt: "Hebrews 3:1" },
      ],
      [
        { name: "Minister of the sanctuary", nt: "Hebrews 8:2" },
        { name: "Minister of the circumcision", nt: "Romans 15:8" },
      ],
      [
        { name: "Bishop of your souls", nt: "1 Peter 2:25" },
      ],
      [
        { name: "Prophet", ot: "Deuteronomy 18:15", nt: "John 7:40", bofm: "1 Nephi 22:20", talmage: true },
        { name: "Prophet of Nazareth", nt: "Matthew 21:11", talmage: true },
        { name: "Prophet mighty in deed and word", nt: "Luke 24:19" },
        { name: "A great prophet", nt: "Luke 7:16", talmage: true },
      ],
      [
        { name: "Rabbi", nt: "John 1:49", talmage: true },
        { name: "Rabboni", nt: "John 20:16", talmage: true },
      ],
      [
        { name: "Master", nt: "Matthew 23:10", bofm: "Jacob 5:4", talmage: true },
        { name: "Good Master", nt: "Matthew 19:16", talmage: true },
      ],
      [
        { name: "Teacher", nt: "John 3:2", talmage: true },
        { name: "Teacher of teachers", talmage: true },
      ],
      [
        { name: "Servant", ot: "Isaiah 42:1", nt: "Matthew 12:18", bofm: "3 Nephi 21:10", talmage: true },
      ],
      [
        { name: "Messenger of the covenant", ot: "Malachi 3:1", bofm: "3 Nephi 24:1" },
      ],
      [
        { name: "Angel of the Lord", ot: "Exodus 3:2" },
        { name: "Angel of his presence", ot: "Isaiah 63:9" },
      ],
      [
        { name: "Witness to the people", ot: "Isaiah 55:4" },
        { name: "Faithful and true witness", nt: "Revelation 3:14" },
        { name: "Faithful witness", nt: "Revelation 1:5" },
      ],
      [
        { name: "Our Exemplar", talmage: true },
      ],
    ],
  },
  {
    title: "Shepherd, bridegroom and household",
    groups: [
      [
        { name: "Shepherd", ot: "Psalm 23:1", nt: "1 Peter 2:25", bofm: "1 Nephi 13:41", talmage: true },
        { name: "Good Shepherd", nt: "John 10:11", bofm: "Alma 5:38", talmage: true },
        { name: "Chief Shepherd", nt: "1 Peter 5:4" },
        { name: "Great Shepherd of the sheep", nt: "Hebrews 13:20" },
        { name: "True Shepherd", bofm: "Helaman 15:13" },
        { name: "Shepherd of Israel", ot: "Psalm 80:1" },
        { name: "One Shepherd", ot: "Ezekiel 34:23", nt: "John 10:16", bofm: "1 Nephi 13:41" },
      ],
      [
        { name: "Bridegroom", nt: "Matthew 9:15", talmage: true },
        { name: "Husband", ot: "Isaiah 54:5", bofm: "3 Nephi 22:5" },
      ],
      [
        { name: "Friend of publicans and sinners", nt: "Matthew 11:19" },
      ],
      [
        { name: "Master of the house", nt: "Luke 13:25" },
      ],
      [
        { name: "Father", bofm: "Jacob 7:22" },
        { name: "Everlasting Father", ot: "Isaiah 9:6", bofm: "2 Nephi 19:6" },
        { name: "Eternal Father", bofm: "Mosiah 15:4" },
        { name: "Father of heaven and earth", bofm: "Helaman 14:12" },
        { name: "The Father and the Son", bofm: "Ether 3:14", talmage: true },
      ],
      [
        { name: "Head", nt: "Ephesians 4:15", talmage: true },
        { name: "Head of the church", nt: "Ephesians 5:23" },
        { name: "Head of all principality and power", nt: "Colossians 2:10" },
        { name: "Eternal Head", bofm: "Helaman 13:38" },
        { name: "Head of every man", nt: "1 Corinthians 11:3" },
      ],
    ],
  },
  {
    title: "Creator",
    groups: [
      [
        { name: "Creator", ot: "Isaiah 40:28", bofm: "2 Nephi 9:5", talmage: true },
        { name: "Great Creator", bofm: "2 Nephi 9:5", talmage: true },
        { name: "Supreme Creator", bofm: "Alma 30:44" },
        { name: "Creator of all things from the beginning", bofm: "Mosiah 3:8" },
        { name: "Creator of heaven and earth", talmage: true },
        { name: "Creator of Israel", ot: "Isaiah 43:15" },
      ],
      [
        { name: "Maker", ot: "Isaiah 54:5", bofm: "2 Nephi 9:40" },
      ],
    ],
  },
  {
    title: "The Word, wisdom and attributes",
    groups: [
      [
        { name: "Word", nt: "John 1:1", talmage: true },
        { name: "Word of God", nt: "Revelation 19:13" },
        { name: "Word of life", nt: "1 John 1:1" },
        { name: "Word of Power", talmage: true },
      ],
      [
        { name: "Truth", nt: "John 14:6" },
        { name: "Truth of the world", bofm: "Ether 4:12" },
      ],
      [
        { name: "The Way", nt: "John 14:6" },
        { name: "New and living way", nt: "Hebrews 10:20" },
      ],
      [
        { name: "Wisdom of God", nt: "1 Corinthians 1:24" },
      ],
      [
        { name: "Power of God", nt: "1 Corinthians 1:24" },
      ],
      [
        { name: "Arm of the Lord", ot: "Isaiah 53:1", nt: "John 12:38", bofm: "Mosiah 14:1" },
      ],
      [
        { name: "Wonderful", ot: "Isaiah 9:6", bofm: "2 Nephi 19:6", talmage: true },
      ],
      [
        { name: "Counselor", ot: "Isaiah 9:6", bofm: "2 Nephi 19:6", talmage: true },
      ],
      [
        { name: "Glory of thy people Israel", nt: "Luke 2:32" },
      ],
      [
        { name: "My strength and my song", ot: "Isaiah 12:2", bofm: "2 Nephi 22:2" },
      ],
    ],
  },
  {
    title: "Light and life",
    groups: [
      [
        { name: "Light", nt: "John 1:9", talmage: true },
        { name: "Light of the world", nt: "John 8:12", bofm: "3 Nephi 11:11", talmage: true },
        { name: "Light and life of the world", bofm: "Mosiah 16:9", talmage: true },
        { name: "True Light", nt: "John 1:9" },
        { name: "Light of men", nt: "John 1:4" },
        { name: "Light to the Gentiles", ot: "Isaiah 49:6", nt: "Luke 2:32", bofm: "1 Nephi 21:6" },
        { name: "Light of Israel", ot: "Isaiah 10:17", bofm: "2 Nephi 20:17" },
        { name: "Everlasting light", ot: "Isaiah 60:19" },
        { name: "Great light", ot: "Isaiah 9:2", nt: "Matthew 4:16", bofm: "2 Nephi 19:2" },
      ],
      [
        { name: "Sun of righteousness", ot: "Malachi 4:2" },
      ],
      [
        { name: "Dayspring", nt: "Luke 1:78", talmage: true },
      ],
      [
        { name: "Star out of Jacob", ot: "Numbers 24:17" },
        { name: "Bright and morning star", nt: "Revelation 22:16" },
        { name: "Day star", nt: "2 Peter 1:19" },
      ],
      [
        { name: "The Life", nt: "John 14:6", talmage: true },
        { name: "Eternal life", nt: "1 John 5:20" },
        { name: "Our life", nt: "Colossians 3:4" },
        { name: "Life of the world", bofm: "3 Nephi 9:18", talmage: true },
        { name: "Quickening spirit", nt: "1 Corinthians 15:45" },
      ],
      [
        { name: "Bread of life", nt: "John 6:35", talmage: true },
        { name: "Living bread", nt: "John 6:51", talmage: true },
        { name: "True bread from heaven", nt: "John 6:32" },
        { name: "Bread of God", nt: "John 6:33", talmage: true },
      ],
      [
        { name: "Fountain of living waters", ot: "Jeremiah 2:13" },
        { name: "Fountain of all righteousness", bofm: "Ether 12:28" },
        { name: "Fountain opened to the house of David", ot: "Zechariah 13:1" },
      ],
      [
        { name: "Vine", nt: "John 15:5", talmage: true },
        { name: "True vine", nt: "John 15:1", bofm: "1 Nephi 15:15", talmage: true },
      ],
      [
        { name: "Plant of renown", ot: "Ezekiel 34:29" },
        { name: "Tender plant", ot: "Isaiah 53:2", bofm: "Mosiah 14:2" },
      ],
    ],
  },
  {
    title: "Rock, refuge and door",
    groups: [
      [
        { name: "Rock", ot: "Deuteronomy 32:4", nt: "1 Corinthians 10:4", bofm: "1 Nephi 15:15", talmage: true },
        { name: "Rock of Israel", ot: "2 Samuel 23:3" },
        { name: "Rock of our salvation", ot: "Psalm 95:1" },
        { name: "Rock of our Redeemer", bofm: "Helaman 5:12" },
        { name: "Rock of righteousness", bofm: "2 Nephi 4:35" },
        { name: "Rock of offence", ot: "Isaiah 8:14", nt: "1 Peter 2:8", bofm: "2 Nephi 18:14" },
      ],
      [
        { name: "Stone", ot: "Psalm 118:22", nt: "Matthew 21:42", bofm: "Jacob 4:16", talmage: true },
        { name: "Chief corner stone", nt: "Ephesians 2:20" },
        { name: "Head of the corner", ot: "Psalm 118:22", nt: "1 Peter 2:7", bofm: "Jacob 4:17", talmage: true },
        { name: "Living stone", nt: "1 Peter 2:4" },
        { name: "Precious corner stone", ot: "Isaiah 28:16" },
        { name: "Tried stone", ot: "Isaiah 28:16" },
        { name: "Stone of stumbling", ot: "Isaiah 8:14", nt: "1 Peter 2:8", bofm: "2 Nephi 18:14" },
        { name: "Stone of Israel", ot: "Genesis 49:24" },
      ],
      [
        { name: "Sure foundation", ot: "Isaiah 28:16", bofm: "Helaman 5:12" },
        { name: "Foundation", nt: "1 Corinthians 3:11" },
      ],
      [
        { name: "Door", nt: "John 10:9", talmage: true },
        { name: "Keeper of the gate", bofm: "2 Nephi 9:41" },
      ],
      [
        { name: "Refuge", ot: "Psalm 46:1" },
        { name: "Fortress", ot: "Psalm 18:2" },
        { name: "High tower", ot: "Psalm 18:2" },
        { name: "Shield", ot: "Psalm 84:11" },
        { name: "Hiding place", ot: "Isaiah 32:2" },
        { name: "Sanctuary", ot: "Isaiah 8:14", bofm: "2 Nephi 18:14" },
        { name: "Strong tower", ot: "Proverbs 18:10" },
      ],
      [
        { name: "Ensign of the people", ot: "Isaiah 11:10" },
      ],
      [
        { name: "Nail in a sure place", ot: "Isaiah 22:23" },
      ],
      [
        { name: "Refiner and purifier of silver", ot: "Malachi 3:3", bofm: "3 Nephi 24:3" },
      ],
    ],
  },
];
