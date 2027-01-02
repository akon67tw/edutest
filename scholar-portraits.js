(() => {
  // Custom trait map so every single one of the 66 scholars has historically recognizable
  // attire, hair, beard, glasses, palette, and signature mini-emblem.
  const TRAITS = {
    // 1. Philosophy (19)
    plato:      { era: "toga",      hair: "greekCurl",   hc: "silver",  sc: "olive",  beard: "fullGreek",  gl: "none",  hat: "none",  emblem: "column" },
    kant:       { era: "cravat18",  hair: "powderedWig", hc: "white",   sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "compass" },
    rousseau:   { era: "cravat18",  hair: "longWave",    hc: "chestnut",sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "leaf" },
    pestalozzi: { era: "cravat18",  hair: "sweptBack",   hc: "grey",    sc: "warm",   beard: "none",       gl: "none",  hat: "none",  emblem: "heart" },
    froebel:    { era: "victorian", hair: "longPart",    hc: "silver",  sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "gifts" },
    spencer:    { era: "victorian", hair: "baldSide",    hc: "silver",  sc: "fair",   beard: "mutton",     gl: "none",  hat: "none",  emblem: "gear" },
    dewey:      { era: "tweedTie",  hair: "partSilver",  hc: "white",   sc: "warm",   beard: "mustache",   gl: "round", hat: "none",  emblem: "book" },
    hutchins:   { era: "tweedTie",  hair: "sweptBack",   hc: "dark",    sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "books" },
    adler:      { era: "bowTie",    hair: "sweptBack",   hc: "silver",  sc: "warm",   beard: "none",       gl: "round", hat: "none",  emblem: "books" },
    peters:     { era: "tweedTie",  hair: "highFore",    hc: "grey",    sc: "fair",   beard: "none",       gl: "rect",  hat: "none",  emblem: "tri" },
    spranger:   { era: "victorian", hair: "sweptBack",   hc: "silver",  sc: "fair",   beard: "goatee",     gl: "pince", hat: "none",  emblem: "prism" },
    pullias:    { era: "tweedTie",  hair: "sidePart",    hc: "silver",  sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "lantern" },
    young:      { era: "tweedTie",  hair: "sidePart",    hc: "brown",   sc: "warm",   beard: "none",       gl: "none",  hat: "none",  emblem: "lantern" },
    sartre:     { era: "modern",    hair: "sweptBack",   hc: "brown",   sc: "fair",   beard: "none",       gl: "thick", hat: "none",  emblem: "quill" },
    buber:      { era: "victorian", hair: "baldSide",    hc: "white",   sc: "warm",   beard: "fullBushy",  gl: "none",  hat: "none",  emblem: "dialogue" },
    freire:     { era: "modern",    hair: "baldSide",    hc: "white",   sc: "bronze", beard: "fullSilver", gl: "rect",  hat: "none",  emblem: "torch" },
    giroux:     { era: "modern",    hair: "sweptBack",   hc: "silver",  sc: "warm",   beard: "goatee",     gl: "round", hat: "none",  emblem: "torch" },
    apple:      { era: "modern",    hair: "sidePart",    hc: "grey",    sc: "fair",   beard: "mustache",   gl: "round", hat: "none",  emblem: "book" },
    rawls:      { era: "tweedTie",  hair: "sidePart",    hc: "white",   sc: "fair",   beard: "none",       gl: "rect",  hat: "none",  emblem: "scale" },

    // 2. Psychology (12)
    piaget:     { era: "bowTie",    hair: "baldSide",    hc: "white",   sc: "warm",   beard: "none",       gl: "round", hat: "beret", emblem: "steps" },
    vygotsky:   { era: "tweedTie",  hair: "sweptFull",   hc: "dark",    sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "scaffold" },
    pavlov:     { era: "victorian", hair: "baldSide",    hc: "white",   sc: "fair",   beard: "fullBushy",  gl: "none",  hat: "none",  emblem: "bell" },
    thorndike:  { era: "victorian", hair: "sidePart",    hc: "brown",   sc: "fair",   beard: "none",       gl: "pince", hat: "none",  emblem: "puzzle" },
    skinner:    { era: "bowTie",    hair: "baldSide",    hc: "grey",    sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "star" },
    bandura:    { era: "modern",    hair: "highFore",    hc: "silver",  sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "mirror" },
    ausubel:    { era: "tweedTie",  hair: "baldSide",    hc: "grey",    sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "nodes" },
    maslow:     { era: "tweedTie",  hair: "sweptBack",   hc: "dark",    sc: "warm",   beard: "mustache",   gl: "none",  hat: "none",  emblem: "pyramid" },
    rogers:     { era: "modern",    hair: "baldSide",    hc: "white",   sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "heart" },
    erikson:    { era: "bowTie",    hair: "sweptFull",   hc: "white",   sc: "fair",   beard: "mustache",   gl: "none",  hat: "none",  emblem: "steps" },
    kohlberg:   { era: "tweedTie",  hair: "sidePart",    hc: "brown",   sc: "warm",   beard: "none",       gl: "none",  hat: "none",  emblem: "scale" },
    gardner:    { era: "modern",    hair: "sidePart",    hc: "grey",    sc: "warm",   beard: "none",       gl: "round", hat: "none",  emblem: "octa" },

    // 3. Pedagogy (10)
    glaser:     { era: "tweedTie",  hair: "highFore",    hc: "dark",    sc: "fair",   beard: "none",       gl: "rect",  hat: "none",  emblem: "flow" },
    gordon:     { era: "modern",    hair: "sidePart",    hc: "grey",    sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "dialogue" },
    kounin:     { era: "tweedTie",  hair: "baldSide",    hc: "grey",    sc: "fair",   beard: "none",       gl: "round", hat: "none",  emblem: "ripple" },
    premack:    { era: "tweedTie",  hair: "sweptBack",   hc: "silver",  sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "star" },
    bloom:      { era: "tweedTie",  hair: "highFore",    hc: "grey",    sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "pyramid" },
    krathwohl:  { era: "tweedTie",  hair: "sidePart",    hc: "silver",  sc: "fair",   beard: "none",       gl: "rect",  hat: "none",  emblem: "heart" },
    guilford:   { era: "tweedTie",  hair: "baldSide",    hc: "white",   sc: "fair",   beard: "none",       gl: "round", hat: "none",  emblem: "cube" },
    torrance:   { era: "tweedTie",  hair: "partSilver",  hc: "white",   sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "spark" },
    goodlad:    { era: "tweedTie",  hair: "sidePart",    hc: "silver",  sc: "fair",   beard: "none",       gl: "rect",  hat: "none",  emblem: "layers" },
    eisner:     { era: "bowTie",    hair: "sweptBack",   hc: "silver",  sc: "warm",   beard: "none",       gl: "round", hat: "none",  emblem: "palette" },

    // 4. Sociology (9)
    comte:      { era: "victorian", hair: "highFore",    hc: "dark",    sc: "fair",   beard: "chin",       gl: "none",  hat: "none",  emblem: "tri" },
    durkheim:   { era: "victorian", hair: "baldSide",    hc: "grey",    sc: "fair",   beard: "fullBushy",  gl: "pince", hat: "none",  emblem: "network" },
    parsons:    { era: "tweedTie",  hair: "baldSide",    hc: "grey",    sc: "fair",   beard: "mustache",   gl: "round", hat: "none",  emblem: "network" },
    merton:     { era: "tweedTie",  hair: "sweptFull",   hc: "silver",  sc: "warm",   beard: "none",       gl: "rect",  hat: "none",  emblem: "prism" },
    weber:      { era: "victorian", hair: "highFore",    hc: "dark",    sc: "fair",   beard: "fullBushy",  gl: "pince", hat: "none",  emblem: "gear" },
    marx:       { era: "victorian", hair: "wildFull",    hc: "silver",  sc: "warm",   beard: "fullMarx",   gl: "none",  hat: "none",  emblem: "scale" },
    bowles:     { era: "modern",    hair: "sidePart",    hc: "silver",  sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "gear" },
    gintis:     { era: "modern",    hair: "sweptBack",   hc: "grey",    sc: "warm",   beard: "fullSilver", gl: "round", hat: "none",  emblem: "gear" },
    bourdieu:   { era: "modern",    hair: "baldSide",    hc: "silver",  sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "books" },

    // 5. Contemporary (4)
    prensky:    { era: "modern",    hair: "sidePart",    hc: "brown",   sc: "warm",   beard: "goatee",     gl: "rect",  hat: "none",  emblem: "chip" },
    khan:       { era: "modern",    hair: "sidePart",    hc: "dark",    sc: "olive",  beard: "none",       gl: "none",  hat: "none",  emblem: "play" },
    slavin:     { era: "tweedTie",  hair: "sidePart",    hc: "grey",    sc: "warm",   beard: "fullSilver", gl: "rect",  hat: "none",  emblem: "book" },
    feynman:    { era: "modern",    hair: "wildFull",    hc: "grey",    sc: "warm",   beard: "none",       gl: "none",  hat: "none",  emblem: "atom" },

    // 6. Exam Extensions (12)
    locke:      { era: "cravat18",  hair: "longWave",    hc: "brown",   sc: "fair",   beard: "none",       gl: "none",  hat: "none",  emblem: "slate" },
    montessori: { era: "womanEdw",  hair: "bunUpdo",     hc: "brown",   sc: "warm",   beard: "none",       gl: "none",  hat: "none",  emblem: "gifts" },
    kilpatrick: { era: "tweedTie",  hair: "sweptFull",   hc: "white",   sc: "fair",   beard: "none",       gl: "pince", hat: "none",  emblem: "tri" },
    freud:      { era: "victorian", hair: "baldSide",    hc: "white",   sc: "fair",   beard: "fullSilver", gl: "round", hat: "none",  emblem: "iceberg" },
    husserl:    { era: "victorian", hair: "baldSide",    hc: "grey",    sc: "fair",   beard: "fullBushy",  gl: "pince", hat: "none",  emblem: "brackets" },
    bruner:     { era: "bowTie",    hair: "sweptBack",   hc: "white",   sc: "warm",   beard: "none",       gl: "thick", hat: "none",  emblem: "spiral" },
    wood:       { era: "modern",    hair: "sidePart",    hc: "grey",    sc: "fair",   beard: "none",       gl: "round", hat: "none",  emblem: "scaffold" },
    atkinson:   { era: "tweedTie",  hair: "sidePart",    hc: "silver",  sc: "fair",   beard: "none",       gl: "rect",  hat: "none",  emblem: "flow" },
    shiffrin:   { era: "modern",    hair: "sweptBack",   hc: "silver",  sc: "warm",   beard: "fullSilver", gl: "rect",  hat: "none",  emblem: "flow" },
    tyler:      { era: "tweedTie",  hair: "baldSide",    hc: "white",   sc: "warm",   beard: "none",       gl: "round", hat: "none",  emblem: "layers" },
    fiedler:    { era: "tweedTie",  hair: "sidePart",    hc: "grey",    sc: "fair",   beard: "mustache",   gl: "rect",  hat: "none",  emblem: "compass" },
    peter:      { era: "tweedTie",  hair: "sidePart",    hc: "grey",    sc: "warm",   beard: "mustache",   gl: "rect",  hat: "none",  emblem: "steps" },
  };

  const CAT_THEME = {
    philosophy:   { bg1: "#fef3c7", bg2: "#fde68a", ring: "#b45309", coat: "#3f2e21", vest: "#78350f", accent: "#0f766e" },
    psychology:   { bg1: "#ccfbf1", bg2: "#99f6e4", ring: "#0f766e", coat: "#1e3a4c", vest: "#0f5c5e", accent: "#d97706" },
    pedagogy:     { bg1: "#ffedd5", bg2: "#fed7aa", ring: "#c2410c", coat: "#2c3e50", vest: "#9a3412", accent: "#0f766e" },
    sociology:    { bg1: "#e0e7ff", bg2: "#c7d2fe", ring: "#4338ca", coat: "#1e293b", vest: "#3730a3", accent: "#b45309" },
    contemporary: { bg1: "#cffafe", bg2: "#a5f3fc", ring: "#0e7490", coat: "#164e63", vest: "#0f766e", accent: "#d97706" },
    exam_ext:     { bg1: "#f3e8ff", bg2: "#e9d5ff", ring: "#7e22ce", coat: "#2e1065", vest: "#6b21a8", accent: "#0f766e" },
  };

  const SKIN_PALETTE = {
    fair:   { base: "#f8dcc8", shade: "#e6bfa5" },
    warm:   { base: "#f2cfb4", shade: "#d9ae8e" },
    olive:  { base: "#e5bc96", shade: "#c89b72" },
    bronze: { base: "#d6a47c", shade: "#b7835b" },
  };

  const HAIR_PALETTE = {
    dark:     "#272220",
    brown:    "#4a3525",
    chestnut: "#5c3a28",
    grey:     "#7b8490",
    silver:   "#b8c1cc",
    white:    "#e5e9ef",
  };

  function renderEmblem(kind, strokeColor) {
    switch (kind) {
      case "column":
        return `<g transform="translate(88,16)" stroke="${strokeColor}" stroke-width="1.3" fill="none">
          <path d="M2,12 h12 M4,12 v-8 M8,12 v-8 M12,12 v-8 M1,4 h14 M3,1 h10 v3 h-10 z"/>
        </g>`;
      case "compass":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.3" fill="none">
          <circle cx="9" cy="9" r="7"/><polygon points="9,4 11,9 9,14 7,9" fill="${strokeColor}" fill-opacity="0.35"/>
        </g>`;
      case "leaf":
        return `<g transform="translate(88,16)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.18">
          <path d="M2,13 C2,5 8,2 14,2 C14,9 10,13 2,13 Z"/><path d="M2,13 L11,5" fill="none"/>
        </g>`;
      case "heart":
        return `<g transform="translate(88,16)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.22">
          <path d="M8,14 C3,10 1,7 1,4.5 A3.3,3.3 0 0,1 8,3.6 A3.3,3.3 0 0,1 15,4.5 C15,7 13,10 8,14 Z"/>
        </g>`;
      case "gifts":
        return `<g transform="translate(86,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.18">
          <circle cx="4" cy="10" r="3"/><rect x="9" y="7" width="6" height="6"/><polygon points="8,1 12,6 4,6"/>
        </g>`;
      case "book":
      case "books":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.3" fill="none">
          <path d="M2,3 Q8,1 8,4 L8,13 Q5,11 2,13 Z M14,3 Q8,1 8,4 L8,13 Q11,11 14,13 Z"/>
        </g>`;
      case "tri":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.18">
          <polygon points="8,1 15,13 1,13"/>
        </g>`;
      case "prism":
        return `<g transform="translate(86,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <polygon points="8,2 14,13 2,13" fill="${strokeColor}" fill-opacity="0.15"/>
          <line x1="0" y1="8" x2="5" y2="8"/><line x1="11" y1="7" x2="17" y2="5"/><line x1="12" y1="10" x2="17" y2="11"/>
        </g>`;
      case "lantern":
        return `<g transform="translate(88,15)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.2">
          <path d="M8,1 L8,3 M5,5 C5,3 11,3 11,5 L10,12 L6,12 Z M5,14 h6"/>
        </g>`;
      case "quill":
        return `<g transform="translate(88,15)" stroke="${strokeColor}" stroke-width="1.3" fill="none">
          <path d="M2,14 C5,10 8,3 14,1 C13,6 10,10 5,12 Z"/>
        </g>`;
      case "dialogue":
        return `<g transform="translate(86,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.15">
          <rect x="1" y="2" width="9" height="6" rx="2"/><rect x="6" y="7" width="9" height="6" rx="2"/>
        </g>`;
      case "torch":
        return `<g transform="translate(89,15)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.25">
          <path d="M6,1 C8,3 9,5 6,7 C3,5 4,3 6,1 Z"/><path d="M4,8 h4 l-1,7 h-2 z"/>
        </g>`;
      case "scale":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <line x1="8" y1="1" x2="8" y2="14"/><line x1="2" y1="4" x2="14" y2="4"/><path d="M1,9 L3,4 L5,9 Z M11,9 L13,4 L15,9 Z"/>
        </g>`;
      case "steps":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.3" fill="none">
          <path d="M1,13 h4 v-3 h4 v-3 h4 v-3 h3"/>
        </g>`;
      case "scaffold":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <line x1="2" y1="14" x2="2" y2="2"/><line x1="14" y1="14" x2="14" y2="2"/><line x1="2" y1="5" x2="14" y2="5"/><line x1="2" y1="10" x2="14" y2="10"/><line x1="2" y1="5" x2="14" y2="10"/>
        </g>`;
      case "bell":
        return `<g transform="translate(88,16)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.2">
          <path d="M4,11 C4,5 5,3 8,3 C11,3 12,5 12,11 L14,12 H2 Z"/><circle cx="8" cy="14" r="1.3"/>
        </g>`;
      case "puzzle":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.16">
          <rect x="2" y="2" width="11" height="11" rx="2"/><circle cx="8" cy="7.5" r="2.2" fill="#fff"/>
        </g>`;
      case "star":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.26">
          <polygon points="8,1 10,6 15,6 11,9 12.5,14 8,11 3.5,14 5,9 1,6 6,6"/>
        </g>`;
      case "mirror":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <circle cx="5" cy="6" r="3"/><path d="M2,13 C2,10 8,10 8,13"/><circle cx="11" cy="6" r="3" stroke-dasharray="2,1"/><path d="M8,13 C8,10 14,10 14,13" stroke-dasharray="2,1"/>
        </g>`;
      case "nodes":
      case "network":
        return `<g transform="translate(86,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}">
          <line x1="8" y1="3" x2="3" y2="11"/><line x1="8" y1="3" x2="13" y2="11"/><line x1="3" y1="11" x2="13" y2="11"/>
          <circle cx="8" cy="3" r="2"/><circle cx="3" cy="11" r="2"/><circle cx="13" cy="11" r="2"/>
        </g>`;
      case "pyramid":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.16">
          <polygon points="8,1 15,13 1,13"/><line x1="5" y1="6" x2="11" y2="6"/><line x1="3" y1="10" x2="13" y2="10"/>
        </g>`;
      case "octa":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.16">
          <polygon points="8,1 13,3 15,8 13,13 8,15 3,13 1,8 3,3"/>
        </g>`;
      case "flow":
        return `<g transform="translate(86,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <rect x="1" y="2" width="4" height="4"/><rect x="6" y="6" width="4" height="4"/><rect x="11" y="10" width="4" height="4"/>
          <path d="M5,4 H8 V6 M10,8 H13 V10"/>
        </g>`;
      case "ripple":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <circle cx="8" cy="8" r="2" fill="${strokeColor}"/><circle cx="8" cy="8" r="4.5"/><circle cx="8" cy="8" r="7" stroke-dasharray="2,1.5"/>
        </g>`;
      case "cube":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <polygon points="8,1 14,4 14,11 8,14 2,11 2,4"/>
          <line x1="8" y1="8" x2="8" y2="14"/><line x1="8" y1="8" x2="14" y2="4"/><line x1="8" y1="8" x2="2" y2="4"/>
        </g>`;
      case "spark":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.24">
          <path d="M8,1 L9.5,6.5 L15,8 L9.5,9.5 L8,15 L6.5,9.5 L1,8 L6.5,6.5 Z"/>
        </g>`;
      case "layers":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <polygon points="8,1 15,4 8,7 1,4"/><polyline points="1,8 8,11 15,8"/><polyline points="1,12 8,15 15,12"/>
        </g>`;
      case "palette":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.16">
          <path d="M8,1 A7,7 0 1,0 14,9 C14,7.5 11,8 11,6.5 C11,5 13,4 11,2 Z"/>
          <circle cx="5" cy="6" r="1" fill="${strokeColor}"/><circle cx="5" cy="10" r="1" fill="${strokeColor}"/>
        </g>`;
      case "gear":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <circle cx="8" cy="8" r="3"/><circle cx="8" cy="8" r="6" stroke-dasharray="2.5,2"/>
        </g>`;
      case "chip":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.16">
          <rect x="4" y="4" width="8" height="8" rx="1"/>
          <path d="M6,1 v3 M10,1 v3 M6,12 v3 M10,12 v3 M1,6 h3 M1,10 h3 M12,6 h3 M12,10 h3" fill="none"/>
        </g>`;
      case "play":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.3" fill="${strokeColor}" fill-opacity="0.22">
          <circle cx="8" cy="8" r="7" fill="none"/><polygon points="6,4.5 12,8 6,11.5"/>
        </g>`;
      case "atom":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.1" fill="none">
          <ellipse cx="8" cy="8" rx="7" ry="3" transform="rotate(35 8 8)"/>
          <ellipse cx="8" cy="8" rx="7" ry="3" transform="rotate(-35 8 8)"/>
          <circle cx="8" cy="8" r="1.5" fill="${strokeColor}"/>
        </g>`;
      case "slate":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="${strokeColor}" fill-opacity="0.12">
          <rect x="2" y="2" width="12" height="12" rx="1.5"/>
        </g>`;
      case "iceberg":
        return `<g transform="translate(87,16)" stroke="${strokeColor}" stroke-width="1.2" fill="none">
          <polygon points="8,1 11,6 5,6" fill="${strokeColor}" fill-opacity="0.28"/><line x1="1" y1="7" x2="15" y2="7" stroke-dasharray="2,1"/>
          <polygon points="4,8 12,8 14,14 2,14" fill="${strokeColor}" fill-opacity="0.12"/>
        </g>`;
      case "brackets":
        return `<g transform="translate(86,16)" stroke="${strokeColor}" stroke-width="1.5" fill="none">
          <path d="M5,2 H2 V14 H5 M11,2 H14 V14 H11"/>
        </g>`;
      case "spiral":
        return `<g transform="translate(87,15)" stroke="${strokeColor}" stroke-width="1.3" fill="none">
          <path d="M8,8 C8,6.5 9.5,6.5 9.5,8 C9.5,10.5 6,10.5 6,8 C6,4 12,4 12,8 C12,13 3,13 3,8 C3,2.5 14,2.5 14,8"/>
        </g>`;
      default:
        return "";
    }
  }

  function renderAttire(era, theme) {
    switch (era) {
      case "toga":
        return `
          <path d="M18,128 C20,104 34,94 60,94 C86,94 100,104 102,128 Z" fill="#f1ece1" stroke="#334155" stroke-width="1.5"/>
          <path d="M36,96 Q58,112 88,103 L96,128 L30,128 Z" fill="${theme.ring}" fill-opacity="0.22" stroke="${theme.ring}" stroke-width="1.2"/>
          <path d="M40,95 Q60,105 80,95" fill="none" stroke="#334155" stroke-width="1.4"/>
        `;
      case "cravat18":
        return `
          <path d="M16,128 C18,102 34,93 60,93 C86,93 102,102 104,128 Z" fill="${theme.coat}" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M45,93 L60,120 L75,93 Z" fill="${theme.vest}"/>
          <path d="M47,91 L60,99 L73,91 L69,108 L60,115 L51,108 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M55,101 Q60,107 65,101 M56,105 Q60,110 64,105" fill="none" stroke="#94a3b8" stroke-width="1"/>
        `;
      case "victorian":
        return `
          <path d="M16,128 C18,102 34,93 60,93 C86,93 102,102 104,128 Z" fill="${theme.coat}" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M47,93 L60,122 L73,93 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.9"/>
          <polygon points="48,93 41,107 52,115" fill="${theme.vest}" stroke="#1e293b" stroke-width="1"/>
          <polygon points="72,93 79,107 68,115" fill="${theme.vest}" stroke="#1e293b" stroke-width="1"/>
          <path d="M52,97 L60,100 L68,97 L65,103 L60,101 L55,103 Z" fill="#1e293b"/>
        `;
      case "womanEdw":
        return `
          <path d="M18,128 C20,103 35,94 60,94 C85,94 100,103 102,128 Z" fill="${theme.coat}" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M44,94 Q60,108 76,94 L72,110 Q60,116 48,110 Z" fill="#fffaf5" stroke="#cbd5e1" stroke-width="1"/>
          <circle cx="60" cy="106" r="3.2" fill="#d97706" stroke="#78350f" stroke-width="1"/>
        `;
      case "bowTie":
        return `
          <path d="M16,128 C18,102 34,94 60,94 C86,94 102,102 104,128 Z" fill="${theme.coat}" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="48,94 60,118 72,94" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>
          <polygon points="46,94 40,108 51,116" fill="${theme.vest}"/>
          <polygon points="74,94 80,108 69,116" fill="${theme.vest}"/>
          <polygon points="52,96 60,99 52,103" fill="${theme.accent}" stroke="#1e293b" stroke-width="0.8"/>
          <polygon points="68,96 60,99 68,103" fill="${theme.accent}" stroke="#1e293b" stroke-width="0.8"/>
          <circle cx="60" cy="99.5" r="2.2" fill="${theme.accent}" stroke="#1e293b" stroke-width="0.8"/>
        `;
      case "modern":
        return `
          <path d="M16,128 C18,102 34,94 60,94 C86,94 102,102 104,128 Z" fill="${theme.coat}" stroke="#1e293b" stroke-width="1.5"/>
          <path d="M47,94 L60,119 L73,94 Z" fill="#f8fafc"/>
          <path d="M48,94 L55,103 L60,100 L65,103 L72,94" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
        `;
      case "tweedTie":
      default:
        return `
          <path d="M16,128 C18,102 34,94 60,94 C86,94 102,102 104,128 Z" fill="${theme.coat}" stroke="#1e293b" stroke-width="1.5"/>
          <polygon points="48,94 60,120 72,94" fill="#ffffff" stroke="#cbd5e1" stroke-width="0.9"/>
          <polygon points="57,98 63,98 62,120 60,124 58,120" fill="${theme.accent}" stroke="#1e293b" stroke-width="0.8"/>
          <polygon points="46,94 40,108 51,116" fill="${theme.vest}"/>
          <polygon points="74,94 80,108 69,116" fill="${theme.vest}"/>
        `;
    }
  }

  function renderBackHair(hair, hairCol) {
    switch (hair) {
      case "powderedWig":
        return `
          <path d="M29,56 C24,68 25,84 33,90 L42,82 Z" fill="${hairCol}" stroke="#475569" stroke-width="1.2"/>
          <path d="M91,56 C96,68 95,84 87,90 L78,82 Z" fill="${hairCol}" stroke="#475569" stroke-width="1.2"/>
          <path d="M28,64 Q33,67 37,64 M27,73 Q32,76 37,73 M83,64 Q87,67 92,64 M83,73 Q88,76 93,73" fill="none" stroke="#94a3b8" stroke-width="1.1"/>
        `;
      case "longWave":
        return `
          <path d="M31,50 C22,68 22,92 31,100 L44,88 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.3"/>
          <path d="M89,50 C98,68 98,92 89,100 L76,88 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.3"/>
        `;
      case "longPart":
        return `
          <path d="M32,52 C26,68 26,88 34,96 L43,84 Z" fill="${hairCol}" stroke="#334155" stroke-width="1.2"/>
          <path d="M88,52 C94,68 94,88 86,96 L77,84 Z" fill="${hairCol}" stroke="#334155" stroke-width="1.2"/>
        `;
      case "bunUpdo":
        return `<circle cx="60" cy="24" r="11.5" fill="${hairCol}" stroke="#1e293b" stroke-width="1.4"/>`;
      case "wildFull":
        return `
          <path d="M28,56 C20,44 26,22 44,18 C54,14 68,14 78,19 C94,25 99,45 91,58 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.4"/>
        `;
      default:
        return "";
    }
  }

  function renderFrontHair(hair, hairCol, hat) {
    if (hat === "beret") {
      return `
        <path d="M33,48 C30,52 30,58 34,60 L37,50 Z" fill="${hairCol}" stroke="#334155" stroke-width="1"/>
        <path d="M87,48 C90,52 90,58 86,60 L83,50 Z" fill="${hairCol}" stroke="#334155" stroke-width="1"/>
        <path d="M26,44 C26,28 50,22 72,26 C88,28 95,38 89,45 C74,40 46,40 26,44 Z" fill="#1e293b" stroke="#0f172a" stroke-width="1.4"/>
        <line x1="60" y1="24" x2="62" y2="20" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
      `;
    }
    switch (hair) {
      case "baldSide":
        return `
          <path d="M33,50 C29,54 30,62 34,64 L37,54 Z" fill="${hairCol}" stroke="#475569" stroke-width="1"/>
          <path d="M87,50 C91,54 90,62 86,64 L83,54 Z" fill="${hairCol}" stroke="#475569" stroke-width="1"/>
          <path d="M51,32 Q60,30 69,32" fill="none" stroke="#cbd5e1" stroke-width="1"/>
        `;
      case "highFore":
        return `
          <path d="M34,54 C33,36 42,27 60,27 C78,27 87,36 86,54 C83,42 75,38 60,38 C45,38 37,42 34,54 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.2"/>
        `;
      case "greekCurl":
        return `
          <path d="M33,54 C31,35 42,24 60,24 C78,24 89,35 87,54 C84,42 76,37 60,37 C44,37 36,42 33,54 Z" fill="${hairCol}" stroke="#334155" stroke-width="1.3"/>
          <path d="M40,34 Q48,29 56,34 M62,34 Q70,29 78,34" fill="none" stroke="#64748b" stroke-width="1.1"/>
        `;
      case "powderedWig":
        return `
          <path d="M33,52 C32,33 44,24 60,24 C76,24 88,33 87,52 C81,39 71,35 60,36 C49,35 39,39 33,52 Z" fill="${hairCol}" stroke="#475569" stroke-width="1.2"/>
        `;
      case "longWave":
      case "longPart":
        return `
          <path d="M33,54 C33,33 44,25 60,25 C76,25 87,33 87,54 C81,40 70,35 60,38 C50,35 39,40 33,54 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.2"/>
        `;
      case "bunUpdo":
        return `
          <path d="M33,55 C32,33 45,26 60,26 C75,26 88,33 87,55 C82,42 70,36 60,39 C50,36 38,42 33,55 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.3"/>
        `;
      case "wildFull":
        return `
          <path d="M32,52 C30,30 43,21 60,21 C77,21 90,30 88,52 C82,36 69,32 58,36 C47,33 38,38 32,52 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.3"/>
        `;
      case "sweptFull":
      case "sweptBack":
        return `
          <path d="M34,54 C32,33 43,23 60,23 C77,23 88,33 86,54 C82,39 72,34 60,34 C48,34 38,39 34,54 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.3"/>
        `;
      case "partSilver":
      case "sidePart":
      default:
        return `
          <path d="M34,54 C32,33 44,24 60,24 C77,24 87,33 86,54 C83,41 72,35 55,36 C46,37 38,41 34,54 Z" fill="${hairCol}" stroke="#1e293b" stroke-width="1.3"/>
          <path d="M46,32 L54,37" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1"/>
        `;
    }
  }

  function renderBeard(beard, hairCol) {
    switch (beard) {
      case "fullGreek":
      case "fullMarx":
        return `
          <path d="M36,66 C35,84 44,102 60,104 C76,102 85,84 84,66 C78,74 70,76 60,76 C50,76 42,74 36,66 Z" fill="${hairCol}" stroke="#334155" stroke-width="1.3"/>
          <path d="M47,73 Q60,70 73,73" fill="none" stroke="#334155" stroke-width="1.2"/>
        `;
      case "fullBushy":
      case "fullSilver":
        return `
          <path d="M36,66 C37,83 47,96 60,97 C73,96 83,83 84,66 C77,73 69,75 60,75 C51,75 43,73 36,66 Z" fill="${hairCol}" stroke="#334155" stroke-width="1.2"/>
          <path d="M48,72 Q60,69 72,72" fill="none" stroke="#475569" stroke-width="1.1"/>
        `;
      case "mustache":
        return `<path d="M48,73 Q54,69 60,72 Q66,69 72,73 Q66,76 60,74 Q54,76 48,73 Z" fill="${hairCol}" stroke="#334155" stroke-width="0.9"/>`;
      case "goatee":
        return `
          <path d="M51,73 Q60,70 69,73" fill="none" stroke="${hairCol}" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M53,81 Q60,93 67,81 Z" fill="${hairCol}" stroke="#334155" stroke-width="0.9"/>
        `;
      case "chin":
        return `<path d="M53,82 Q60,92 67,82 Z" fill="${hairCol}"/>`;
      case "mutton":
        return `
          <path d="M35,62 C33,73 37,84 44,86 L44,75 Z" fill="${hairCol}"/>
          <path d="M85,62 C87,73 83,84 76,86 L76,75 Z" fill="${hairCol}"/>
        `;
      default:
        return "";
    }
  }

  function renderGlasses(gl) {
    switch (gl) {
      case "round":
        return `<g stroke="#334155" stroke-width="1.5" fill="#ffffff" fill-opacity="0.16">
          <circle cx="49" cy="59" r="7.5"/><circle cx="71" cy="59" r="7.5"/>
          <path d="M56.5,59 Q60,57 63.5,59" fill="none"/><line x1="36" y1="57" x2="41.5" y2="58.5"/><line x1="78.5" y1="58.5" x2="84" y2="57"/>
        </g>`;
      case "rect":
        return `<g stroke="#1e293b" stroke-width="1.5" fill="#ffffff" fill-opacity="0.14">
          <rect x="41.5" y="53" width="15" height="10.5" rx="2.5"/><rect x="63.5" y="53" width="15" height="10.5" rx="2.5"/>
          <line x1="56.5" y1="57.5" x2="63.5" y2="57.5"/><line x1="36" y1="56.5" x2="41.5" y2="57"/><line x1="78.5" y1="57" x2="84" y2="56.5"/>
        </g>`;
      case "thick":
        return `<g stroke="#0f172a" stroke-width="2.2" fill="#ffffff" fill-opacity="0.15">
          <rect x="41" y="52.5" width="15.5" height="11" rx="3"/><rect x="63.5" y="52.5" width="15.5" height="11" rx="3"/>
          <line x1="56.5" y1="57" x2="63.5" y2="57"/>
        </g>`;
      case "pince":
        return `<g stroke="#78350f" stroke-width="1.3" fill="#ffffff" fill-opacity="0.14">
          <circle cx="49" cy="59" r="6.8"/><circle cx="71" cy="59" r="6.8"/>
          <path d="M55.8,58 Q60,55 64.2,58" fill="none"/><path d="M77.5,61 Q82,73 79,86" fill="none" stroke-dasharray="1.5,1.5"/>
        </g>`;
      default:
        return "";
    }
  }

  window.renderScholarPortraitSvg = function renderScholarPortraitSvg(scholar) {
    const t = TRAITS[scholar.id] || {
      era: "tweedTie",
      hair: "sidePart",
      hc: "grey",
      sc: "warm",
      beard: "none",
      gl: "none",
      hat: "none",
      emblem: "book",
    };
    const theme = CAT_THEME[scholar.category] || CAT_THEME.philosophy;
    const skin = SKIN_PALETTE[t.sc] || SKIN_PALETTE.warm;
    const hairCol = HAIR_PALETTE[t.hc] || HAIR_PALETTE.grey;
    const uid = `p_${scholar.id}`;

    const hasFullBeard = t.beard === "fullGreek" || t.beard === "fullMarx" || t.beard === "fullBushy" || t.beard === "fullSilver";

    return `
      <svg viewBox="0 0 120 132" class="scholar-portrait-svg" role="img" aria-label="${scholar.nameZh} (${scholar.nameEn}) 人物畫像">
        <defs>
          <linearGradient id="${uid}_bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${theme.bg1}"/>
            <stop offset="100%" stop-color="${theme.bg2}"/>
          </linearGradient>
          <clipPath id="${uid}_clip">
            <rect x="6" y="6" width="108" height="120" rx="54" ry="54"/>
          </clipPath>
        </defs>

        <!-- Medallion Backdrop -->
        <rect x="6" y="6" width="108" height="120" rx="54" ry="54" fill="url(#${uid}_bg)"/>
        <!-- Subtle paper aura -->
        <circle cx="60" cy="62" r="40" fill="#ffffff" fill-opacity="0.32"/>

        <g clip-path="url(#${uid}_clip)">
          <!-- Back Hair -->
          ${renderBackHair(t.hair, hairCol)}

          <!-- Neck -->
          <rect x="51" y="79" width="18" height="20" rx="6" fill="${skin.shade}"/>

          <!-- Attire -->
          ${renderAttire(t.era, theme)}

          <!-- Ears -->
          <ellipse cx="35" cy="61" rx="4.2" ry="6.5" fill="${skin.shade}" stroke="#a17b5f" stroke-width="0.8"/>
          <ellipse cx="85" cy="61" rx="4.2" ry="6.5" fill="${skin.shade}" stroke="#a17b5f" stroke-width="0.8"/>

          <!-- Head -->
          <path d="M36,54 C36,36 46,29 60,29 C74,29 84,36 84,54 C84,74 74,87 60,87 C46,87 36,74 36,54 Z" fill="${skin.base}" stroke="#8d6b52" stroke-width="1.2"/>

          <!-- Soft cheek shading -->
          <ellipse cx="45" cy="67" rx="4.5" ry="2.6" fill="#e07a5f" fill-opacity="0.14"/>
          <ellipse cx="75" cy="67" rx="4.5" ry="2.6" fill="#e07a5f" fill-opacity="0.14"/>

          <!-- Eyes & Brows -->
          <path d="M43,53 Q49,50 55,53" fill="none" stroke="${t.hc === "white" || t.hc === "silver" ? "#64748b" : "#3f2e21"}" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M65,53 Q71,50 77,53" fill="none" stroke="${t.hc === "white" || t.hc === "silver" ? "#64748b" : "#3f2e21"}" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="49" cy="59" r="2.3" fill="#1e293b"/>
          <circle cx="71" cy="59" r="2.3" fill="#1e293b"/>
          <circle cx="49.7" cy="58.3" r="0.7" fill="#ffffff"/>
          <circle cx="71.7" cy="58.3" r="0.7" fill="#ffffff"/>

          <!-- Nose -->
          <path d="M60,56 L58.5,66.5 Q60.5,68 63,66.5" fill="none" stroke="#8d6b52" stroke-width="1.3" stroke-linecap="round"/>

          <!-- Mouth (hidden if full beard covers) -->
          ${hasFullBeard ? "" : `<path d="M53.5,75 Q60,78.5 66.5,75" fill="none" stroke="#8d5b4c" stroke-width="1.5" stroke-linecap="round"/>`}

          <!-- Beard / Mustache -->
          ${renderBeard(t.beard, hairCol)}

          <!-- Front Hair / Hat -->
          ${renderFrontHair(t.hair, hairCol, t.hat)}

          <!-- Glasses -->
          ${renderGlasses(t.gl)}
        </g>

        <!-- Double Classical Medallion Frame -->
        <rect x="6" y="6" width="108" height="120" rx="54" ry="54" fill="none" stroke="${theme.ring}" stroke-width="2.2"/>
        <rect x="9.5" y="9.5" width="101" height="113" rx="50.5" ry="50.5" fill="none" stroke="${theme.ring}" stroke-opacity="0.35" stroke-width="1"/>

        <!-- Corner Emblem Badge -->
        <circle cx="95" cy="23" r="13.5" fill="#ffffff" stroke="${theme.ring}" stroke-width="1.6"/>
        ${renderEmblem(t.emblem, theme.ring)}
      </svg>
    `;
  };
})();
