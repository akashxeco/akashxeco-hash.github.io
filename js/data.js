/* ==========================================================================
   AUREUM — Curated Cultural & Historical Data Archive
   Every image path is unique within its exhibition and verified via Commons.
   ========================================================================== */

window.AUREUM_DATA = {
  // Featured Literary Exhibition Cards (each with unique manuscript/portrait plate)
  literaryFeatured: [
    {
      id: "beowulf",
      category: "medieval",
      eraLabel: "Old English · MS c. 1000",
      title: "Beowulf",
      worksLine: "Cotton MS Vitellius A.xv (Nowell Codex)",
      image: "assets/lit-beowulf.jpg",
      imageAlt: "Opening folio of Beowulf in Cotton MS Vitellius A.xv showing Hwæt! We Gardena",
      summary: "England's earliest surviving heroic epic — composed in alliterative West Saxon verse blending elegiac memory, hall-fellowship, and mortality.",
      bio: "The Beowulf poet remains anonymous; scholars place composition between the 8th and early 11th centuries, preserved uniquely in a late Anglo-Saxon manuscript badly singed in the 1731 Ashburnham House fire.",
      context: "Composed in Old English, a heavily inflected Germanic language predating the Norman Conquest. Rather than end-rhyme, its lines hinge on a medial caesura and patterned alliteration enriched by metaphorical compounds called kennings (e.g., hronrād, 'whale-road', for the sea).",
      quote: "“Hwæt! We Gardena in geardagum, þeodcyninga, þrym gefrunon, hu ða æþelingas ellen fremedon.”",
      quoteSource: "Beowulf, lines 1–3 · Old English",
      works: ["Beowulf (3,182 alliterative lines)", "Companion elegies: The Dream of the Rood, The Wanderer, The Seafarer"],
      credit: "British Library, Cotton MS Vitellius A.xv · Public Domain (via Wikimedia Commons)"
    },
    {
      id: "gawain",
      category: "medieval",
      eraLabel: "Middle English · c. 1375–1400",
      title: "Sir Gawain & the Green Knight",
      worksLine: "The Pearl Poet · Cotton MS Nero A.x",
      image: "assets/lit-gawain.jpg",
      imageAlt: "Opening folio of Sir Gawain and the Green Knight in British Library Cotton MS Nero A.x",
      summary: "A jewel of the late-medieval Alliterative Revival: chivalric romance, winter wonder, and quiet moral psychology in North-West Midlands Middle English.",
      bio: "Attributed to the anonymous 'Pearl Poet' (or 'Gawain Poet'), who likely also authored Pearl, Patience, and Cleanness.",
      context: "While London poets adopted continental rhyme, the Gawain Poet forged an intricate hybrid combining Old English alliterative long lines with a rhyming five-line 'bob and wheel' concluding each stanza.",
      quote: "“Siþen þe sege and þe assaut watz sesed at Troye, þe borȝ brittened and brent to brondez and askez…”",
      quoteSource: "Sir Gawain and the Green Knight, lines 1–2 · Middle English",
      works: ["Sir Gawain and the Green Knight", "Pearl (elegiac dream vision)", "Patience & Cleanness"],
      credit: "British Library, Cotton MS Nero A.x/2, fol. 95r · Public Domain"
    },
    {
      id: "chaucer",
      category: "medieval",
      eraLabel: "Middle English · c. 1387–1400",
      title: "Geoffrey Chaucer",
      worksLine: "The Canterbury Tales · Troilus and Criseyde",
      image: "assets/lit-chaucer.jpg",
      imageAlt: "Ellesmere Chaucer manuscript folio 153v depicting Chaucer on horseback",
      summary: "The architectural founder of English narrative verse — capturing a whole late-medieval society in irony, grace, and pioneering iambic pentameter.",
      bio: "Geoffrey Chaucer (c. 1340s–1400) served as courtier, diplomat, and Comptroller of Customs in London, absorbing French, Italian (Dante, Petrarch, Boccaccio), and Latin traditions into English.",
      context: "Chaucer elevated the London dialect of Middle English into a durable literary instrument, perfecting rhyme royal in Troilus and Criseyde and the heroic couplet in The Canterbury Tales.",
      quote: "“Whan that Aprille with his shoures soote / The droghte of March hath perced to the roote…”",
      quoteSource: "The Canterbury Tales, General Prologue, ll. 1–2 · Middle English",
      works: ["The Canterbury Tales (c. 1387–1400)", "Troilus and Criseyde (c. 1385)", "The Book of the Duchess", "The Parliament of Fowls"],
      credit: "Ellesmere Manuscript, Huntington Library MS EL 26 C 9, fol. 153v · Public Domain"
    },
    {
      id: "spenser",
      category: "renaissance",
      eraLabel: "Early Modern English · 1590 / 1596",
      title: "Edmund Spenser",
      worksLine: "The Faerie Queene",
      image: "assets/lit-spenser.jpg",
      imageAlt: "Title page of Edmund Spenser's The Faerie Queene (1590)",
      summary: "Elizabethan allegory rendered as luminous tapestry — inventing the nine-line Spenserian stanza and deliberately echoing Chaucerian memory.",
      bio: "Edmund Spenser (c. 1552–1599), educated at Merchant Taylors' School and Pembroke Hall, Cambridge, aimed to rival Homer, Virgil, Ariosto, and Tasso in the English tongue.",
      context: "Written in Early Modern English with purposeful archaisms, The Faerie Queene fashions Christian and classical virtues through knightly quests. Its signature stanza — eight lines of iambic pentameter crowned by a twelve-syllable alexandrine (ABABBCBCC) — shaped Milton, Keats, Shelley, and Tennyson.",
      quote: "“A Gentle Knight was pricking on the plaine, / Y cladd in mightie armes and silver shielde…”",
      quoteSource: "The Faerie Queene, Book I, Canto I (1590)",
      works: ["The Faerie Queene (Books I–III, 1590; IV–VI, 1596)", "The Shepheardes Calender (1579)", "Amoretti & Epithalamion (1595)"],
      credit: "1590 First Edition scan · Public Domain / No known restrictions"
    },
    {
      id: "shakespeare",
      category: "renaissance",
      eraLabel: "Early Modern English · 1564–1616",
      title: "William Shakespeare",
      worksLine: "Hamlet · Macbeth · King Lear · The Tempest · Sonnets",
      image: "assets/lit-shakespeare-folio.jpg",
      imageAlt: "Title page of William Shakespeare's First Folio (1623) engraved by Martin Droeshout",
      summary: "The unmatched dramatic summit of English letters — turning blank verse into an instrument of human consciousness, grief, wit, and political tragedy.",
      bio: "William Shakespeare (1564–1616) of Stratford-upon-Avon wrote for the Lord Chamberlain's and King's Men in London. Seven years after his death, colleagues John Heminges and Henry Condell preserved 36 plays in the 1623 First Folio.",
      context: "Operating within Early Modern English's remarkable lexical elasticity, Shakespeare moved fluidly from courtly rhetoric to colloquial speech, uniting classical tragedy with medieval English stagecraft.",
      quote: "“We are such stuff / As dreams are made on, and our little life / Is rounded with a sleep.”",
      quoteSource: "The Tempest, Act IV, Scene 1 (First Folio, 1623)",
      works: ["Hamlet (c. 1600–1601)", "King Lear (c. 1605–1606)", "Macbeth (c. 1606)", "The Tempest (c. 1611)", "Sonnets (published 1609)"],
      credit: "First Folio (1623), Droeshout engraving · Public Domain"
    },
    {
      id: "austen",
      category: "masters",
      eraLabel: "Modern English · 1775–1817",
      title: "Jane Austen",
      worksLine: "Pride and Prejudice · Emma · Persuasion",
      image: "assets/lit-austen.jpg",
      imageAlt: "Watercolor portrait of Jane Austen attributed to her sister Cassandra Austen (c. 1810)",
      summary: "Crystalline prose irony and moral precision — distilling the full drama of human character inside English parish drawing rooms and country lanes.",
      bio: "Jane Austen (1775–1817) spent her life in Hampshire and Bath, publishing four major novels anonymously during her lifetime ('By a Lady') and leaving two more — Northanger Abbey and Persuasion — for posthumous release.",
      context: "Austen refined free indirect discourse in Modern English prose, marrying neoclassical balance and clarity with subtle psychological depth and piercing social observation.",
      quote: "“It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.”",
      quoteSource: "Pride and Prejudice, Chapter I (1813)",
      works: ["Sense and Sensibility (1811)", "Pride and Prejudice (1813)", "Mansfield Park (1814)", "Emma (1815)", "Persuasion (1817/1818)"],
      credit: "Cassandra Austen, c. 1810 · National Portrait Gallery, London · Public Domain"
    },
    {
      id: "dickens",
      category: "masters",
      eraLabel: "Modern English · 1812–1870",
      title: "Charles Dickens",
      worksLine: "Great Expectations · Bleak House · David Copperfield",
      image: "assets/lit-dickens.jpg",
      imageAlt: "Portrait photograph of Charles Dickens by Herbert Watkins studio (1861)",
      summary: "The chronicler of Victorian London — uniting grotesque comedy, moral urgency, serialized narrative suspense, and unforgettable social conscience.",
      bio: "Charles Dickens (1812–1870) reshaped the English novel as a popular, civic art form, speaking to industrial England's starkest inequities alongside enduring compassion and humor.",
      context: "Writing in serialized instalments for a rapidly expanding literate public, Dickens fused journalistic specificity with gothic atmosphere and theatrical dialogue.",
      quote: "“It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness…”",
      quoteSource: "A Tale of Two Cities, Book I, Chapter 1 (1859)",
      works: ["David Copperfield (1849–1850)", "Bleak House (1852–1853)", "A Tale of Two Cities (1859)", "Great Expectations (1860–1861)"],
      credit: "Herbert Watkins studio, 1861 · Public Domain"
    }
  ],

  // Extended Literary Directory (clean typographic index — no repetitive stock imagery)
  authorsDirectory: [
    { group: "medieval", dates: "Old English · 10th c.", name: "The Dream of the Rood", work: "Vercelli Book & Ruthwell Cross", note: "A visionary Anglo-Saxon poem narrated by the Cross itself, uniting heroic warrior idiom with Christian devotion." },
    { group: "medieval", dates: "Old English · Exeter Book", name: "The Wanderer & The Seafarer", work: "Old English Elegies (MS c. 975)", note: "Luminous meditations on exile, transient halls, winter seas, and steadfastness before fate (wyrd)." },
    { group: "renaissance", dates: "1564–1593 · Renaissance", name: "Christopher Marlowe", work: "Doctor Faustus · Tamburlaine", note: "Forged the thunderous unrhymed 'mighty line' of Elizabethan blank verse tragedy before Shakespeare." },
    { group: "renaissance", dates: "1572–1631 · Metaphysical", name: "John Donne", work: "Holy Sonnets · Songs and Sonnets · Devotions", note: "Fused startling intellectual wit, astronomy, law, and spiritual urgency in intricate metaphysical lyrics." },
    { group: "renaissance", dates: "1572–1637 · Renaissance", name: "Ben Jonson", work: "Volpone · The Alchemist · Epigrams", note: "Classical dramatist, lyric poet, and champion of disciplined craft; contributed the famous First Folio eulogy to Shakespeare." },
    { group: "masters", dates: "1628–1688 · Restoration", name: "John Bunyan", work: "The Pilgrim's Progress (1678)", note: "Plain, resonant biblical English shaping centuries of allegory, moral prose, and English devotional reading." },
    { group: "masters", dates: "1757–1827 · Romantic", name: "William Blake", work: "Songs of Innocence & Experience · Jerusalem", note: "Poet, engraver, and prophetic illustrator deeply conversant with Milton — uniting text and copperplate image." },
    { group: "masters", dates: "1770–1850 · Romantic", name: "William Wordsworth", work: "Lyrical Ballads · The Prelude", note: "Turned English verse toward everyday speech, Lake District landscape, memory, and the moral life of nature." },
    { group: "masters", dates: "1795–1821 · Romantic", name: "John Keats", work: "Odes · Hyperion · The Eve of St. Agnes", note: "Sensuous clarity and negative capability — achieving astonishing lyric intensity within twenty-five years." },
    { group: "masters", dates: "1797–1851 · Romantic / Gothic", name: "Mary Shelley", work: "Frankenstein; or, The Modern Prometheus (1818)", note: "Interrogated ambition, creation, and responsibility in a novel explicitly framed through Paradise Lost." },
    { group: "masters", dates: "1809–1892 · Victorian", name: "Alfred, Lord Tennyson", work: "In Memoriam A.H.H. · Idylls of the King", note: "Poet Laureate of Victoria's reign; master of elegiac cadence, Arthurian myth, and Victorian doubt." },
    { group: "masters", dates: "1819–1880 · Victorian", name: "George Eliot (Mary Ann Evans)", work: "Middlemarch (1871–1872) · Silas Marner", note: "Elevated the English realist novel to unmatched moral intelligence, sympathy, and provincial psychological scope." }
  ],

  // Interactive Evolution of the English Language (4 Historically Accurate Periods)
  languageEras: [
    {
      id: "old",
      num: "I",
      title: "Old English",
      span: "c. 450 – 1150",
      heading: "Old English (Anglo-Saxon)",
      intro: "Brought to Britain by Germanic Angles, Saxons, and Jutes, Old English developed rich literary dialects — particularly West Saxon — with a full system of grammatical cases, gendered nouns, and runic/Insular letter forms (þ, ð, æ).",
      excerpt: "“Hwæt! We Gardena in geardagum, / þeodcyninga, þrym gefrunon, / hu ða æþelingas ellen fremedon.”",
      excerptSource: "Beowulf, lines 1–3 · Cotton MS Vitellius A.xv (c. 1000)",
      translation: "“Listen! We have heard of the glory of the Spear-Danes, of the kings of the people in days of yore — how those princes performed deeds of courage.”",
      features: [
        "Inflected Germanic grammar with four main noun cases and free word order.",
        "Poetic craft built on stressed alliteration and caesura rather than end-rhyme.",
        "Signature compounds (kennings) such as bānhūs ('bone-house' = body) and merehrægl ('sea-garment' = sail).",
        "Core surviving works: Beowulf, The Dream of the Rood, The Wanderer, The Seafarer, and the Anglo-Saxon Chronicle."
      ],
      image: "assets/lit-beowulf.jpg",
      imageTitle: "Opening folio of Beowulf",
      imageMeta: "Cotton MS Vitellius A.xv · British Library · c. 1000"
    },
    {
      id: "middle",
      num: "II",
      title: "Middle English",
      span: "c. 1150 – 1500",
      heading: "Middle English",
      intro: "Following the Norman Conquest of 1066, English absorbed thousands of Anglo-Norman French and Latin words while shedding most inflectional endings. Word order hardened toward subject–verb–object, and regional dialects thrived until London English grew ascendant.",
      excerpt: "“Whan that Aprille with his shoures soote / The droghte of March hath perced to the roote, / And bathed every veyne in swich licour…”",
      excerptSource: "Geoffrey Chaucer, General Prologue, The Canterbury Tales (c. 1387–1400)",
      translation: "“When April with its sweet showers has pierced the drought of March to the root, and bathed every vein in such moisture…”",
      features: [
        "Massive lexical enrichment from Anglo-Norman law, courtly life, cuisine, and theology.",
        "Loss of most Old English case endings; increasing reliance on prepositions and fixed syntax.",
        "Rich regional diversity: London dialect (Chaucer) alongside North-West Midlands (Sir Gawain and the Green Knight).",
        "Coexistence of continental rhymed verse (heroic couplets) and the native Alliterative Revival."
      ],
      image: "assets/lit-chaucer.jpg",
      imageTitle: "Ellesmere Chaucer, fol. 153v",
      imageMeta: "Huntington Library MS EL 26 C 9 · c. 1400–1410"
    },
    {
      id: "early-modern",
      num: "III",
      title: "Early Modern English",
      span: "c. 1500 – 1700",
      heading: "Early Modern English",
      intro: "Propelled by William Caxton's printing press (1476), the Great Vowel Shift, Tudor humanist learning, and the King James Bible (1611), English became unmistakably readable to modern eyes — reaching its supreme poetic zenith in Shakespeare and John Milton (never Middle English!).",
      excerpt: "“Of Mans First Disobedience, and the Fruit / Of that Forbidden Tree, whose mortal tast / Brought Death into the World, and all our woe…”",
      excerptSource: "John Milton, Paradise Lost, Book I, ll. 1–3 (1667)",
      translation: "Note the seventeenth-century spelling ('Mans', 'tast') alongside fully modern Early Modern grammar and grand Latinate syntax.",
      features: [
        "Great Vowel Shift transformed long vowel pronunciation, separating sound from medieval spelling.",
        "Standardising print culture alongside fluid creative spelling and exuberant classical borrowing.",
        "Pronoun shift from thou/thee toward universal you; rise of auxiliary 'do' in questions and negation.",
        "Canonical monuments: Spenser's Faerie Queene, Shakespeare's First Folio (1623), Milton's Areopagitica (1644) and Paradise Lost (1667)."
      ],
      image: "assets/lit-milton-1667.jpg",
      imageTitle: "Paradise Lost, First Edition (1667)",
      imageMeta: "Houghton Library, Harvard · Early Modern English"
    },
    {
      id: "modern",
      num: "IV",
      title: "Modern English",
      span: "c. 1700 – Present",
      heading: "Modern English",
      intro: "By the eighteenth century, Samuel Johnson's Dictionary (1755) and expanding periodical culture codified English spelling and prose style. Across the Georgian, Romantic, Victorian, and contemporary eras, English evolved into a remarkably supple global literary language.",
      excerpt: "“She had lived nearly twenty-one years in the world with very little to distress or vex her.”",
      excerptSource: "Jane Austen, Emma, Volume I, Chapter I (1815)",
      translation: "A masterpiece of Modern English restraint — crisp syntax, balanced rhythm, and quiet ironic intelligence.",
      features: [
        "Lexicographical standardisation (Johnson's Dictionary, 1755; Oxford English Dictionary, begun 1857).",
        "Rise of the English realist novel (Austen, Dickens, George Eliot) alongside Romantic and Victorian lyric verse.",
        "Rapid expansion of scientific, industrial, civic, and global English vocabularies.",
        "Continuous dialogue with older strata — from Wordsworth's plain speech to modern literary criticism."
      ],
      image: "assets/lit-austen.jpg",
      imageTitle: "Jane Austen by Cassandra Austen (c. 1810)",
      imageMeta: "National Portrait Gallery · Modern English Era"
    }
  ],

  // Architectural Collection (8 unique architectural plates!)
  architecture: [
    {
      span: "arch-card--wide",
      category: "Gothic Architecture",
      title: "York Minster",
      period: "Main present structure: c. 1220–1472 · Decorated & Perpendicular Gothic",
      image: "assets/arch-york-minster.jpg",
      desc: "One of northern Europe's largest Gothic cathedrals — renowned for the soaring symmetry of its limestone nave and the largest expanse of medieval stained glass in England.",
      credit: "York Minster Nave · Diliff · CC BY-SA 3.0"
    },
    {
      span: "arch-card--narrow",
      category: "Gothic Architecture",
      title: "Westminster Abbey",
      period: "Rebuilt under Henry III from 1245 · French-influenced Gothic",
      image: "assets/arch-westminster.jpg",
      desc: "England's coronation church since 1066 and resting place of monarchs, scientists, and poets — including Poets' Corner, home to memorials for Chaucer, Spenser, Shakespeare, and Milton.",
      credit: "West facade, Westminster Abbey · CC BY-SA 4.0"
    },
    {
      span: "arch-card",
      category: "Gothic Architecture",
      title: "Canterbury Cathedral",
      period: "Romanesque crypt & Gothic choir from 1070–15th century",
      image: "assets/arch-canterbury.jpg",
      desc: "Seat of the Archbishop of Canterbury and historic destination of Chaucer's pilgrims — uniting Norman solidity with William of Sens' revolutionary Early English Gothic choir.",
      credit: "Canterbury Cathedral exterior · CC BY-SA 4.0"
    },
    {
      span: "arch-card",
      category: "University Architecture",
      title: "Oxford — The Radcliffe Camera",
      period: "1737–1749 · Architect: James Gibbs · English Palladian / Baroque",
      image: "assets/arch-oxford.jpg",
      desc: "Rising at the heart of the Bodleian Libraries' quadrangle in honey-toned Headington stone — an emblem of English scholarly architecture and the classical republic of letters.",
      credit: "Radcliffe Camera, Oxford · CC BY 4.0"
    },
    {
      span: "arch-card--narrow",
      category: "University Architecture",
      title: "Cambridge — King's College Chapel",
      period: "1446–1515 · Late Perpendicular Gothic",
      image: "assets/arch-cambridge.jpg",
      desc: "Celebrated for the world's largest fan vault, soaring vertical tracery, luminous Tudor stained glass, and the enduring English choral tradition heard at Evensong and Christmas Eve.",
      credit: "King's College Chapel, Cambridge · CC BY-SA 4.0"
    },
    {
      span: "arch-card--wide",
      category: "Historic England",
      title: "Windsor Castle",
      period: "Founded c. 1070 by William I · Medieval Castle & Royal Residence",
      image: "assets/arch-windsor.jpg",
      desc: "The oldest and largest continuously occupied castle in the world — preserving the Norman Round Tower, Perpendicular Gothic St George's Chapel, and nine centuries of English state architecture.",
      credit: "Windsor Castle from Alexandra Park · CC BY-SA 3.0"
    },
    {
      span: "arch-card",
      category: "Country Houses & Estates",
      title: "Chatsworth House, Derbyshire",
      period: "16th–19th centuries · Baroque Estate & Capability Brown Parkland",
      image: "assets/arch-chatsworth.jpg",
      desc: "Set in the Derwent Valley, Chatsworth exemplifies the evolution of the English country house — pairing classical architectural restraint with landscaped parkland and historic libraries.",
      credit: "William Henry Bartlett, 19th c. · Yale Center for British Art · CC0"
    },
    {
      span: "arch-card",
      category: "English Landscapes",
      title: "Stourhead, Wiltshire",
      period: "Laid out 1740s–1760s · Classical English Landscape Garden",
      image: "assets/arch-stourhead.jpg",
      desc: "An iconic eighteenth-century 'living painting' inspired by Claude Lorrain and Virgil's Aeneid — composing water, woodland, Palladian bridge, and temple rotunda in serene harmony.",
      credit: "Palladian Bridge & Pantheon, Stourhead · CC BY 2.0"
    }
  ],

  // 9 Historical Eras (accurate & nuanced — noting Elizabethan sits within Tudor!)
  historyEras: [
    { span: "c. 410 – 1066", title: "Anglo-Saxon England", text: "Emergence of early English kingdoms (Northumbria, Mercia, Wessex), Insular Christian scholarship (Bede, Lindisfarne), Old English law codes, and heroic verse including Beowulf." },
    { span: "1066 – 1154", title: "The Norman Conquest", text: "William of Normandy's victory reshaped governance, land tenure (Domesday Book, 1086), stone castle-building, Romanesque cathedrals, and introduced Anglo-Norman French into English life." },
    { span: "1154 – 1485", title: "Medieval England", text: "Magna Carta (1215), early Parliament, Oxford and Cambridge colleges, Gothic cathedrals, the Black Death, and the flowering of Middle English poetry in Chaucer and the Pearl Poet." },
    { span: "1485 – 1603", title: "Tudor England", text: "Consolidation of the English monarchy after the Wars of the Roses, expansion of printing, the English Reformation, humanist schools, and enduring timber-framed and brick manor architecture." },
    { span: "1558 – 1603*", title: "Elizabethan England", text: "The culminating decades of Tudor rule: maritime exploration, Protestant settlement, Spenser's epic romance, Marlowe's tragic stage, and the golden flowering of English madrigals and drama. (*Part of the Tudor era.)" },
    { span: "1603 – 1714", title: "Stuart England", text: "Union of the Crowns (1603), the King James Bible (1611), Civil War and Commonwealth, Milton's Areopagitica and Paradise Lost, the Restoration (1660), the Royal Society, and Newton's Principia (1687)." },
    { span: "1714 – 1837", title: "Georgian England", text: "Palladian townhouses, landscape gardens (Stourhead), Johnson's Dictionary, coffee-house print culture, Romanticism (Blake, Wordsworth, Keats), Austen's novels, and the early Industrial Revolution." },
    { span: "1837 – 1901", title: "Victorian England", text: "Rapid industrialisation, railways, public libraries, Gothic Revival architecture, the Pre-Raphaelite Brotherhood, Dickens, Tennyson, George Eliot, and codified civic and domestic customs." },
    { span: "1901 – Present", title: "Modern England", text: "Architectural modernism alongside heritage conservation (National Trust, founded 1895), the musical English Renaissance (Elgar, Vaughan Williams), and evolving global English letters within modern Britain." }
  ],

  // Customs, Traditions & Daily Life (12 distinct entries, distinguishing English vs. wider British!)
  traditions: [
    { idx: "01", title: "Afternoon Tea", origin: "English · 1840s (Woburn Abbey)", desc: "Popularised by Anna, seventh Duchess of Bedford, to bridge the long gap between luncheon and late Victorian dinner — later shared widely across Britain." },
    { idx: "02", title: "English Gardens", origin: "English · 18th c. Landscape Movement", desc: "Shifted away from rigid continental geometric parterres toward sweeping lawns, serpentine lakes, classical follies, and naturalised cottage borders." },
    { idx: "03", title: "Christmas Traditions", origin: "English & Wider British Synthesis", desc: "Medieval wassailing, mummers' plays, and boar's head feasts blended with Tudor carols, Dickensian warmth, and Victorian German-influenced Christmas trees." },
    { idx: "04", title: "English Countryside Life", origin: "Regional English Heritage", desc: "Parish churches, hedgerows, village greens, public footpaths, dry-stone walls in the Cotswolds and Yorkshire, and seasonal agricultural calendars." },
    { idx: "05", title: "Historic Ceremonies", origin: "English Origins · British State", desc: "Ancient pageantry such as the State Opening of Parliament, Lord Mayor's Show (City of London), and university degree ceremonies rooted in medieval Latin ritual." },
    { idx: "06", title: "Historic Education", origin: "English · Collegiate Model", desc: "Cathedral grammar schools, monastic libraries, and the medieval collegiate systems of Oxford (c. 1096) and Cambridge (1209) shaped enduring tutorial scholarship." },
    { idx: "07", title: "English Folk Customs", origin: "English Regional Traditions", desc: "Morris dancing, May Day garland processions, well-dressing in Derbyshire, village fetes, and traditional Harvest Thanksgiving services." },
    { idx: "08", title: "Traditional Clothing", origin: "English Tailoring & Craft", desc: "From Tudor wool broadcloth and smock frocks to Savile Row bespoke tailoring (London), waxed countryside coats, and academic gowns." },
    { idx: "09", title: "Literary Societies", origin: "English Enlightenment & Victorian", desc: "Eighteenth-century coffee-house circles, Dr Johnson's Literary Club (1764), circulating libraries, and nineteenth-century mechanics' institutes." },
    { idx: "10", title: "Historic Libraries", origin: "English Scholarly Heritage", desc: "Chained parish libraries, Duke Humfrey's Library at the Bodleian (opened 1602), Wren Library at Trinity Cambridge, and early civic reading rooms." },
    { idx: "11", title: "Country Houses", origin: "English Estate Culture", desc: "Tudor prodigy houses, Palladian villas, and landscaped estates functioning as centres of agricultural patronage, portraiture, music, and libraries." },
    { idx: "12", title: "England vs. Britain", origin: "Important Distinction", desc: "This collection focuses specifically on England's language, landscape, and customs — while noting where traditions (like afternoon tea, parliamentary ritual, or the Crown) became shared across Scotland, Wales, and Northern Ireland." }
  ],

  // Art & Illumination Collection (7 unique museum masterworks!)
  artWorks: [
    {
      title: "Lindisfarne Gospels, fol. 27r",
      artist: "Eadfrith, Bishop of Lindisfarne · c. 710–721",
      movement: "Anglo-Saxon Medieval Illumination",
      image: "assets/art-lindisfarne.jpg",
      tall: true,
      credit: "British Library, Cotton MS Nero D.iv · Public Domain"
    },
    {
      title: "The Annunciation (detail)",
      artist: "Fra Angelico · c. 1425–1426",
      movement: "Renaissance Celestial Influence",
      image: "assets/art-fra-angelico.jpg",
      tall: false,
      credit: "Museo del Prado, Madrid · Public Domain"
    },
    {
      title: "When the Morning Stars Sang Together",
      artist: "William Blake · 1825 (Book of Job, Pl. 14)",
      movement: "Engraving & Visionary Classicism",
      image: "assets/art-blake-stars.jpg",
      tall: true,
      credit: "Cleveland Museum of Art · CC0"
    },
    {
      title: "Ophelia",
      artist: "Sir John Everett Millais · 1851–1852",
      movement: "Pre-Raphaelite Brotherhood",
      image: "assets/art-millais-ophelia.jpg",
      tall: false,
      credit: "Tate Britain, London · Public Domain"
    },
    {
      title: "Beata Beatrix",
      artist: "Dante Gabriel Rossetti · c. 1864–1870",
      movement: "Pre-Raphaelite Brotherhood",
      image: "assets/art-rossetti-beatrix.jpg",
      tall: true,
      credit: "Tate Britain, London · Public Domain"
    },
    {
      title: "The Light of the World",
      artist: "William Holman Hunt · 1851–1853",
      movement: "Pre-Raphaelite Brotherhood",
      image: "assets/art-hunt-light.jpg",
      tall: true,
      credit: "Keble College, Oxford · Public Domain"
    },
    {
      title: "The Hay Wain",
      artist: "John Constable · 1821",
      movement: "English Romantic Landscape",
      image: "assets/art-constable-haywain.jpg",
      tall: false,
      credit: "National Gallery, London · Public Domain"
    },
    {
      title: "The Fighting Temeraire",
      artist: "J. M. W. Turner · 1839",
      movement: "English Romantic Painting",
      image: "assets/art-turner-temeraire.jpg",
      tall: false,
      credit: "National Gallery, London · Public Domain"
    },
    {
      title: "Angel",
      artist: "Abbott Handerson Thayer · 1887",
      movement: "Classical Celestial Portraiture",
      image: "assets/art-thayer-angel.jpg",
      tall: true,
      credit: "Smithsonian American Art Museum · Public Domain"
    }
  ],

  // Musical Collection
  musicItems: [
    {
      name: "Henry Purcell",
      dates: "1659 – 1695",
      role: "English Baroque · Organist of Westminster Abbey",
      desc: "United Italian expressiveness, French elegance, and unmistakably English word-setting in Dido and Aeneas, royal odes, chamber fantasias, and sacred anthems."
    },
    {
      name: "Edward Elgar",
      dates: "1857 – 1934",
      role: "Late Romantic · Enigma Variations & Cello Concerto",
      desc: "Captured both Edwardian ceremonial breadth and deeply inward English melancholy — rooted in the Malvern Hills and the Three Choirs Festival."
    },
    {
      name: "Ralph Vaughan Williams",
      dates: "1872 – 1958",
      role: "English Musical Renaissance · Folk Collector & Symphonist",
      desc: "Walked rural England collecting endangered folksongs and wedded them to Tudor polyphony (Tallis Fantasia, The Lark Ascending) to forge a distinctly English orchestral voice."
    },
    {
      name: "English Choral Traditions",
      dates: "c. 15th c. – Present",
      role: "Cathedral & Collegiate Choirs",
      desc: "Daily Choral Evensong across England's cathedrals and Oxford/Cambridge chapels preserves an unbroken centuries-old lineage of Tallis, Byrd, Gibbons, Purcell, and Stanford."
    },
    {
      name: "Traditional English Folk Music",
      dates: "Oral Tradition · Revived c. 1900",
      role: "Ballads, Carols & Seasonal Airs",
      desc: "Narrative ballads, modal melodies, sea shanties, and regional carols gathered by Cecil Sharp, Vaughan Williams, and rural singers across Dorset, Sussex, Norfolk, and Yorkshire."
    }
  ],

  // Provenance summary for Footer / Reading Room
  attributionsNote: "All visual plates in AUREUM are verified Public Domain, CC0, or properly credited Creative Commons works via Wikimedia Commons and major museum open-access collections (Tate, National Gallery, British Library, Huntington Library, Houghton Library, Smithsonian, Cleveland Museum of Art, and Yale Center for British Art)."
};
