// @ktheme/tokens CommonJS bundle
const PALETTES = {
  "ink": {
    "name": "Ink Terminal",
    "note": "ink-terminal-modern, phosphor green on near-black",
    "light": false,
    "c": {
      "bg": "#0A1112",
      "surf": "#101A1C",
      "surf2": "#1B2A2D",
      "ink": "#D7F5E6",
      "ink2": "#A7C8BC",
      "pri": "#6CFF9A",
      "onpri": "#03240F",
      "priC": "#1F6640",
      "onpriC": "#D7FFE4",
      "sec": "#536373",
      "onsec": "#EAF3FF",
      "sec2": "#8AD0B0",
      "bdg": "#8AD0B0",
      "onbdg": "#0E3021",
      "info": "#8AD0B0",
      "outv": "#365047",
      "ok": "#6CFF9A",
      "err": "#CF6679",
      "warn": "#FFC98A",
      "sky1": "#1c4a5c",
      "sky2": "#12333a",
      "gnd": "#10241d",
      "gnd2": "#0a1112"
    }
  },
  "lcars": {
    "name": "LCARS Amber",
    "note": "lcars, amber + mauve + lilac on black",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#1C132A",
      "surf2": "#3D1F5C",
      "ink": "#F3E9FF",
      "ink2": "#D0B3E6",
      "pri": "#FF9900",
      "onpri": "#1B0E24",
      "priC": "#CC7A2B",
      "onpriC": "#3D1F00",
      "sec": "#CC6699",
      "onsec": "#2B1224",
      "sec2": "#CC99CC",
      "bdg": "#CC6699",
      "onbdg": "#2B1224",
      "info": "#CC99CC",
      "outv": "#4D2F5C",
      "ok": "#FF9900",
      "err": "#FF0000",
      "warn": "#FFC46B",
      "sky1": "#3D1F5C",
      "sky2": "#241338",
      "gnd": "#1C132A",
      "gnd2": "#120C1C"
    }
  },
  "lcars_blue": {
    "name": "LCARS Okuda Blue",
    "note": "lcars-blue, Okuda ice blue + pale purple + gold on dark aubergine (queue K18)",
    "light": false,
    "c": {
      "bg": "#0C0814",
      "surf": "#161024",
      "surf2": "#281E3D",
      "ink": "#F0E6FF",
      "ink2": "#C5B5E6",
      "pri": "#5599FF",
      "onpri": "#0C0814",
      "priC": "#3164CA",
      "onpriC": "#F0E6FF",
      "sec": "#CC99FF",
      "onsec": "#0C0814",
      "sec2": "#FF9900",
      "bdg": "#5599FF",
      "onbdg": "#0C0814",
      "info": "#CC99FF",
      "outv": "#3D305C",
      "ok": "#5599FF",
      "err": "#FF4444",
      "warn": "#FF9900",
      "sky1": "#24305C",
      "sky2": "#121838",
      "gnd": "#181228",
      "gnd2": "#0C0814"
    }
  },
  "lcars_tng": {
    "name": "LCARS — TNG",
    "note": "lcars-tng, canonical TNG Okuda palette on pure black (queue K13)",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#000000",
      "surf2": "#1F1F3D",
      "ink": "#FFCC99",
      "ink2": "#FFCC99",
      "pri": "#FF9900",
      "onpri": "#000000",
      "priC": "#FFCC99",
      "onpriC": "#000000",
      "sec": "#CC99CC",
      "onsec": "#000000",
      "sec2": "#CC6699",
      "bdg": "#CC99CC",
      "onbdg": "#000000",
      "info": "#CC6699",
      "outv": "#CC99CC",
      "ok": "#FF9900",
      "err": "#FF0000",
      "warn": "#FFC46B",
      "sky1": "#333366",
      "sky2": "#1F1F3D",
      "gnd": "#1a1a33",
      "gnd2": "#000000"
    }
  },
  "metro": {
    "name": "Windows Phone Metro",
    "note": "windows-phone-metro, flat cyan on black",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#0F0F0F",
      "surf2": "#1F1F1F",
      "ink": "#F0F8FF",
      "ink2": "#B8CAD6",
      "pri": "#00AEEF",
      "onpri": "#00151F",
      "priC": "#0078D7",
      "onpriC": "#000508",
      "sec": "#9DB2C4",
      "onsec": "#001A33",
      "sec2": "#4DC3F5",
      "bdg": "#9DB2C4",
      "onbdg": "#001A33",
      "info": "#00AEEF",
      "outv": "#4D5A66",
      "ok": "#00AEEF",
      "err": "#CF6679",
      "warn": "#FFC300",
      "sky1": "#0a3a63",
      "sky2": "#04263f",
      "gnd": "#062033",
      "gnd2": "#001a33"
    }
  },
  "metro_zune": {
    "name": "Metro Zune Orange",
    "note": "metro-zune, published WP7 Metro orange on black with neutral greys (queue K20)",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#000000",
      "surf2": "#242424",
      "ink": "#FFFFFF",
      "ink2": "#CCCCCC",
      "pri": "#F09609",
      "onpri": "#000000",
      "priC": "#9F6306",
      "onpriC": "#FFFFFF",
      "sec": "#CCCCCC",
      "onsec": "#000000",
      "sec2": "#999999",
      "bdg": "#F09609",
      "onbdg": "#000000",
      "info": "#CCCCCC",
      "outv": "#333333",
      "ok": "#F09609",
      "err": "#E81123",
      "warn": "#F0A30A",
      "sky1": "#3a1a10",
      "sky2": "#24120b",
      "gnd": "#201510",
      "gnd2": "#181818"
    }
  },
  "metro_magenta": {
    "name": "Metro Magenta",
    "note": "metro-magenta, Windows Phone magenta on pitch black (queue K18)",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#141414",
      "surf2": "#282828",
      "ink": "#FFFFFF",
      "ink2": "#B3B3B3",
      "pri": "#E0115F",
      "onpri": "#FFFFFF",
      "priC": "#A00040",
      "onpriC": "#FFFFFF",
      "sec": "#D80073",
      "onsec": "#FFFFFF",
      "sec2": "#E0115F",
      "bdg": "#E0115F",
      "onbdg": "#FFFFFF",
      "info": "#E0115F",
      "outv": "#404040",
      "ok": "#E0115F",
      "err": "#FF3366",
      "warn": "#F0A30A",
      "sky1": "#3a081a",
      "sky2": "#1f040e",
      "gnd": "#1a050d",
      "gnd2": "#000000"
    }
  },
  "metro_cyan": {
    "name": "Metro Cyan",
    "note": "metro-cyan, vivid cyan tiles on black (queue K13)",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#0F0F0F",
      "surf2": "#3D4854",
      "ink": "#F0F8FF",
      "ink2": "#B8CAD6",
      "pri": "#00AEEF",
      "onpri": "#001A33",
      "priC": "#0078D7",
      "onpriC": "#000508",
      "sec": "#2D89EF",
      "onsec": "#001A33",
      "sec2": "#00CC6A",
      "bdg": "#2D89EF",
      "onbdg": "#001A33",
      "info": "#00CC6A",
      "outv": "#222222",
      "ok": "#00AEEF",
      "err": "#F13B4A",
      "warn": "#F0A30A",
      "sky1": "#0f3a5c",
      "sky2": "#081f33",
      "gnd": "#0d1a26",
      "gnd2": "#000000"
    }
  },
  "material_design": {
    "name": "Material Design 3",
    "note": "material-design, M3 baseline light scheme, seed #6750A4 (queue K11)",
    "light": true,
    "c": {
      "bg": "#FEF7FF",
      "surf": "#FEF7FF",
      "surf2": "#E7E0EC",
      "ink": "#1D1B20",
      "ink2": "#49454F",
      "pri": "#6750A4",
      "onpri": "#FFFFFF",
      "priC": "#EADDFF",
      "onpriC": "#21005D",
      "sec": "#625B71",
      "onsec": "#FFFFFF",
      "sec2": "#7D5260",
      "bdg": "#625B71",
      "onbdg": "#FFFFFF",
      "info": "#7D5260",
      "outv": "#CAC4D0",
      "ok": "#6750A4",
      "err": "#B3261E",
      "warn": "#F59E0B",
      "sky1": "#EADDFF",
      "sky2": "#D0BCFF",
      "gnd": "#E6E0E9",
      "gnd2": "#DED8E1"
    }
  },
  "material_design_dark": {
    "name": "Material Design 3 Dark",
    "note": "material-design-dark, M3 baseline dark scheme, seed #6750A4 (queue K11)",
    "light": false,
    "c": {
      "bg": "#141218",
      "surf": "#141218",
      "surf2": "#49454F",
      "ink": "#E6E0E9",
      "ink2": "#CAC4D0",
      "pri": "#D0BCFF",
      "onpri": "#381E72",
      "priC": "#4F378B",
      "onpriC": "#EADDFF",
      "sec": "#CCC2DC",
      "onsec": "#332D41",
      "sec2": "#EFB8C8",
      "bdg": "#CCC2DC",
      "onbdg": "#332D41",
      "info": "#EFB8C8",
      "outv": "#49454F",
      "ok": "#D0BCFF",
      "err": "#F2B8B5",
      "warn": "#F59E0B",
      "sky1": "#4F378B",
      "sky2": "#381E72",
      "gnd": "#211F26",
      "gnd2": "#141218"
    }
  },
  "liquid_glass": {
    "name": "Liquid Glass",
    "note": "liquid-glass, Apple Liquid Glass light, HIG system colours (queue K12)",
    "light": true,
    "c": {
      "bg": "#FFFFFF",
      "surf": "#FFFFFF",
      "surf2": "#F2F2F7",
      "ink": "#000000",
      "ink2": "#3C3C43",
      "pri": "#1E6EF4",
      "onpri": "#FFFFFF",
      "priC": "#E4EEFE",
      "onpriC": "#092149",
      "sec": "#564ADE",
      "onsec": "#FFFFFF",
      "sec2": "#008198",
      "bdg": "#564ADE",
      "onbdg": "#FFFFFF",
      "info": "#008198",
      "outv": "#C7C7CC",
      "ok": "#1E6EF4",
      "err": "#E9152D",
      "warn": "#F59E0B",
      "sky1": "#E4EEFE",
      "sky2": "#C7DBFC",
      "gnd": "#F2F2F7",
      "gnd2": "#E5E5EA"
    }
  },
  "liquid_glass_dark": {
    "name": "Liquid Glass Dark",
    "note": "liquid-glass-dark, Apple Liquid Glass dark, HIG system colours (queue K12)",
    "light": false,
    "c": {
      "bg": "#000000",
      "surf": "#000000",
      "surf2": "#1C1C1E",
      "ink": "#FFFFFF",
      "ink2": "#EBEBF5",
      "pri": "#0091FF",
      "onpri": "#000000",
      "priC": "#002C4C",
      "onpriC": "#5CB8FF",
      "sec": "#6D7CFF",
      "onsec": "#000000",
      "sec2": "#00D2E0",
      "bdg": "#6D7CFF",
      "onbdg": "#000000",
      "info": "#00D2E0",
      "outv": "#2C2C2E",
      "ok": "#0091FF",
      "err": "#FF4245",
      "warn": "#F59E0B",
      "sky1": "#002C4C",
      "sky2": "#000000",
      "gnd": "#2C2C2E",
      "gnd2": "#000000"
    }
  },
  "aero": {
    "name": "Frutiger Aero",
    "note": "frutiger-aero, sky and nature, light-first",
    "light": true,
    "c": {
      "bg": "#EAF7FF",
      "surf": "#F7FCFF",
      "surf2": "#DDF1FF",
      "ink": "#173A52",
      "ink2": "#34566E",
      "pri": "#1895CF",
      "onpri": "#000000",
      "priC": "#A9E6FF",
      "onpriC": "#00314D",
      "sec": "#3F9D44",
      "onsec": "#06290B",
      "sec2": "#1D8BFF",
      "bdg": "#1D8BFF",
      "onbdg": "#0B2543",
      "info": "#1D8BFF",
      "outv": "#A9C7DA",
      "ok": "#1D8BFF",
      "err": "#BA1A1A",
      "warn": "#8A5A00",
      "sky1": "#BEEBFF",
      "sky2": "#DAF0FF",
      "gnd": "#79D87E",
      "gnd2": "#3f8f57"
    }
  },
  "navy": {
    "name": "Navy Gold",
    "note": "navy-gold, metallic gold on navy",
    "light": false,
    "c": {
      "bg": "#0A1630",
      "surf": "#1A2645",
      "surf2": "#2A3655",
      "ink": "#E8E3D8",
      "ink2": "#C9C4B9",
      "pri": "#D4AF37",
      "onpri": "#0A1630",
      "priC": "#856D34",
      "onpriC": "#FFF8DC",
      "sec": "#4A90E2",
      "onsec": "#262626",
      "sec2": "#9C8970",
      "bdg": "#4A90E2",
      "onbdg": "#262626",
      "info": "#4A90E2",
      "outv": "#44483E",
      "ok": "#D4AF37",
      "err": "#CF6679",
      "warn": "#E0B84C",
      "sky1": "#16305c",
      "sky2": "#0e1f3f",
      "gnd": "#141f38",
      "gnd2": "#0a1630"
    }
  },
  "cobalt": {
    "name": "Linkpoint Cobalt",
    "note": "linkpoint-cobalt, deep cobalt blue metallic on near-black",
    "light": false,
    "c": {
      "bg": "#030712",
      "surf": "#111827",
      "surf2": "#1F2937",
      "ink": "#F9FAFB",
      "ink2": "#9CA3AF",
      "pri": "#38BDF8",
      "onpri": "#030712",
      "priC": "#0369A1",
      "onpriC": "#E0F2FE",
      "sec": "#818CF8",
      "onsec": "#030712",
      "sec2": "#F43F5E",
      "bdg": "#818CF8",
      "onbdg": "#030712",
      "info": "#F43F5E",
      "outv": "#1F2937",
      "ok": "#38BDF8",
      "err": "#EF4444",
      "warn": "#F59E0B",
      "sky1": "#123a6b",
      "sky2": "#0a2038",
      "gnd": "#0e1626",
      "gnd2": "#030712"
    }
  },
  "gold": {
    "name": "Linkpoint Gold",
    "note": "linkpoint-gold, metallic gold on deep navy obsidian",
    "light": false,
    "c": {
      "bg": "#0A0D14",
      "surf": "#141722",
      "surf2": "#1F293D",
      "ink": "#F3F4F6",
      "ink2": "#9CA3AF",
      "pri": "#D4AF37",
      "onpri": "#0A0D14",
      "priC": "#856D34",
      "onpriC": "#FFF8DC",
      "sec": "#818CF8",
      "onsec": "#0A0D14",
      "sec2": "#38BDF8",
      "bdg": "#818CF8",
      "onbdg": "#0A0D14",
      "info": "#38BDF8",
      "outv": "#1F293D",
      "ok": "#D4AF37",
      "err": "#EF4444",
      "warn": "#F59E0B",
      "sky1": "#16305c",
      "sky2": "#0e1f3f",
      "gnd": "#121a2e",
      "gnd2": "#0A0D14"
    }
  },
  "paper": {
    "name": "Paper & Ink",
    "note": "paper-ink, hueless, maximum legibility",
    "light": true,
    "c": {
      "bg": "#F0F0EB",
      "surf": "#FAF9F6",
      "surf2": "#EBEAE4",
      "ink": "#2C2C2C",
      "ink2": "#454545",
      "pri": "#2C2C2C",
      "onpri": "#FAF9F6",
      "priC": "#454545",
      "onpriC": "#FAF9F6",
      "sec": "#595959",
      "onsec": "#FAF9F6",
      "sec2": "#6B6B6B",
      "bdg": "#2C2C2C",
      "onbdg": "#FAF9F6",
      "info": "#454545",
      "outv": "#C9C9C9",
      "ok": "#2C6B3F",
      "err": "#BA1A1A",
      "warn": "#8A5A00",
      "sky1": "#d9d9d2",
      "sky2": "#eceae3",
      "gnd": "#cfcec6",
      "gnd2": "#bfbeb6"
    }
  },
  "deco": {
    "name": "Art Deco",
    "note": "art-deco, gold hairlines on ivory-black",
    "light": false,
    "c": {
      "bg": "#0B0A0A",
      "surf": "#141314",
      "surf2": "#232124",
      "ink": "#F3E8D0",
      "ink2": "#C9BDA2",
      "pri": "#D4AF37",
      "onpri": "#1A1405",
      "priC": "#8F7121",
      "onpriC": "#FFFEF9",
      "sec": "#F4E7CF",
      "onsec": "#221A0A",
      "sec2": "#5E5E6A",
      "bdg": "#5E5E6A",
      "onbdg": "#F6EAD1",
      "info": "#5E5E6A",
      "outv": "#4B4332",
      "ok": "#D4AF37",
      "err": "#FFB4AB",
      "warn": "#E0B84C",
      "sky1": "#1d1a14",
      "sky2": "#12100c",
      "gnd": "#191712",
      "gnd2": "#0b0a0a"
    }
  },
  "noir": {
    "name": "Neo-Noir Neon",
    "note": "neo-noir-neon, violet and cyan glow",
    "light": false,
    "c": {
      "bg": "#090A10",
      "surf": "#111420",
      "surf2": "#1C2130",
      "ink": "#E7EAF7",
      "ink2": "#B9C0D8",
      "pri": "#aa43ff",
      "onpri": "#090A10",
      "priC": "#4B1D73",
      "onpriC": "#E7CBFF",
      "sec": "#00D1FF",
      "onsec": "#00222B",
      "sec2": "#FF3D9E",
      "bdg": "#00D1FF",
      "onbdg": "#00222B",
      "info": "#00D1FF",
      "outv": "#363D52",
      "ok": "#00D1FF",
      "err": "#FF6B6B",
      "warn": "#FF3D9E",
      "sky1": "#2a1140",
      "sky2": "#12132a",
      "gnd": "#141827",
      "gnd2": "#090a10"
    }
  },
  "emerald": {
    "name": "Emerald Silver",
    "note": "emerald-silver, silver on deep emerald",
    "light": false,
    "c": {
      "bg": "#0D3B2E",
      "surf": "#1A5544",
      "surf2": "#2A6554",
      "ink": "#E8F5E8",
      "ink2": "#C9E4D9",
      "pri": "#C0C0C0",
      "onpri": "#0D3B2E",
      "priC": "#505050",
      "onpriC": "#F5F5F5",
      "sec": "#50C878",
      "onsec": "#444444",
      "sec2": "#8BA888",
      "bdg": "#50C878",
      "onbdg": "#444444",
      "info": "#50C878",
      "outv": "#3E4E44",
      "ok": "#50C878",
      "err": "#D98494",
      "warn": "#E0B84C",
      "sky1": "#14584a",
      "sky2": "#0d3b2e",
      "gnd": "#123f33",
      "gnd2": "#0a2e24"
    }
  },
  "amber": {
    "name": "Midnight Amber",
    "note": "midnight-amber, amber on midnight blue",
    "light": false,
    "c": {
      "bg": "#0C1824",
      "surf": "#15202E",
      "surf2": "#253447",
      "ink": "#E8EEF5",
      "ink2": "#B8C5D6",
      "pri": "#FFBF00",
      "onpri": "#0C1824",
      "priC": "#CC9900",
      "onpriC": "#473500",
      "sec": "#D4A76A",
      "onsec": "#0C1824",
      "sec2": "#D4A76A",
      "bdg": "#D4A76A",
      "onbdg": "#0C1824",
      "info": "#D4A76A",
      "outv": "#3D4854",
      "ok": "#FFBF00",
      "err": "#CF6679",
      "warn": "#FFBF00",
      "sky1": "#16324a",
      "sky2": "#0c1824",
      "gnd": "#132234",
      "gnd2": "#0c1824"
    }
  },
  "crimson": {
    "name": "Obsidian Crimson",
    "note": "obsidian-crimson, crimson on obsidian",
    "light": false,
    "c": {
      "bg": "#0A0A0A",
      "surf": "#141414",
      "surf2": "#2D2D2D",
      "ink": "#F5F5F5",
      "ink2": "#D0D0D0",
      "pri": "#DC143C",
      "onpri": "#F5F5F5",
      "priC": "#B00F30",
      "onpriC": "#F7C2CD",
      "sec": "#A8505A",
      "onsec": "#F5F5F5",
      "sec2": "#A8505A",
      "bdg": "#A8505A",
      "onbdg": "#F5F5F5",
      "info": "#D0D0D0",
      "outv": "#3D3D3D",
      "ok": "#DC143C",
      "err": "#FF6B6B",
      "warn": "#DC143C",
      "sky1": "#241014",
      "sky2": "#12100f",
      "gnd": "#1a1414",
      "gnd2": "#0a0a0a"
    }
  },
  "nouveau": {
    "name": "Art Nouveau",
    "note": "art-nouveau, organic curves, botanical accents, and decorative linework with a warm natural palette",
    "light": true,
    "c": {
      "bg": "#F6F0E6",
      "surf": "#FFF8EE",
      "surf2": "#E7D8C7",
      "ink": "#2C2218",
      "ink2": "#584638",
      "pri": "#7B5737",
      "onpri": "#FFF7EE",
      "priC": "#D9C2A9",
      "onpriC": "#352214",
      "sec": "#71915D",
      "onsec": "#0D2500",
      "sec2": "#C3764B",
      "bdg": "#71915D",
      "onbdg": "#0D2500",
      "info": "#C3764B",
      "outv": "#CBB8A5",
      "ok": "#6B8F57",
      "err": "#BA1A1A",
      "warn": "#C3764B",
      "sky1": "#c4af99",
      "sky2": "#fbf4ea",
      "gnd": "#fcf6ec",
      "gnd2": "#F6F0E6"
    }
  },
  "aurora": {
    "name": "Aurora Glass Night",
    "note": "aurora-glass-night, night-first glass aesthetic with aurora accents and disciplined blur",
    "light": false,
    "c": {
      "bg": "#0A1224",
      "surf": "#101C33",
      "surf2": "#1D2B4A",
      "ink": "#E7F0FF",
      "ink2": "#B5C7E9",
      "pri": "#6DE8FF",
      "onpri": "#03212A",
      "priC": "#2A6F85",
      "onpriC": "#D6F7FF",
      "sec": "#8C7CFF",
      "onsec": "#1A133C",
      "sec2": "#7CFFD8",
      "bdg": "#8C7CFF",
      "onbdg": "#1A133C",
      "info": "#7CFFD8",
      "outv": "#334364",
      "ok": "#8C7CFF",
      "err": "#CF6679",
      "warn": "#7CFFD8",
      "sky1": "#2b4d6b",
      "sky2": "#0d172c",
      "gnd": "#0e192f",
      "gnd2": "#0A1224"
    }
  },
  "burgundy": {
    "name": "Burgundy Rose Gold",
    "note": "burgundy-rose-gold, rich burgundy with elegant rose gold metallic accents",
    "light": false,
    "c": {
      "bg": "#2D0F1A",
      "surf": "#3D1525",
      "surf2": "#5C2A3D",
      "ink": "#FFE6ED",
      "ink2": "#E6C0CC",
      "pri": "#B76E79",
      "onpri": "#2D0F1A",
      "priC": "#93575F",
      "onpriC": "#F4E5E7",
      "sec": "#8C5869",
      "onsec": "#FFE6ED",
      "sec2": "#C99BA5",
      "bdg": "#8C5869",
      "onbdg": "#FFE6ED",
      "info": "#C99BA5",
      "outv": "#6D3F4D",
      "ok": "#8C5869",
      "err": "#FFB4AB",
      "warn": "#C99BA5",
      "sky1": "#6c3648",
      "sky2": "#351220",
      "gnd": "#381322",
      "gnd2": "#2D0F1A"
    }
  },
  "calm": {
    "name": "Calm Clinical",
    "note": "calm-clinical, low-stress healthcare/admin palette with clear status readability",
    "light": true,
    "c": {
      "bg": "#F5FAFD",
      "surf": "#FFFFFF",
      "surf2": "#E5EEF4",
      "ink": "#1F394B",
      "ink2": "#445F72",
      "pri": "#38779e",
      "onpri": "#F5FAFD",
      "priC": "#C4DFF2",
      "onpriC": "#17374D",
      "sec": "#4B9D75",
      "onsec": "#062A1C",
      "sec2": "#7292AC",
      "bdg": "#4B9D75",
      "onbdg": "#062A1C",
      "info": "#7292AC",
      "outv": "#B5C8D5",
      "ok": "#4DAA7C",
      "err": "#BA1A1A",
      "warn": "#7292AC",
      "sky1": "#aecadb",
      "sky2": "#fafdfe",
      "gnd": "#fcfefe",
      "gnd2": "#F5FAFD"
    }
  },
  "charcoal": {
    "name": "Charcoal Champagne",
    "note": "charcoal-champagne, sophisticated charcoal gray with warm champagne accents",
    "light": false,
    "c": {
      "bg": "#1F1F1F",
      "surf": "#2A2A2A",
      "surf2": "#3D3D3D",
      "ink": "#F5F5F5",
      "ink2": "#D0D0D0",
      "pri": "#F7E7CE",
      "onpri": "#1F1F1F",
      "priC": "#C5B8A5",
      "onpriC": "#6A4000",
      "sec": "#6B6B6B",
      "onsec": "#F5F5F5",
      "sec2": "#D4C4A8",
      "bdg": "#6B6B6B",
      "onbdg": "#F5F5F5",
      "info": "#D4C4A8",
      "outv": "#4D4D4D",
      "ok": "#6B6B6B",
      "err": "#CF6679",
      "warn": "#D4C4A8",
      "sky1": "#5e5c57",
      "sky2": "#252525",
      "gnd": "#272727",
      "gnd2": "#1F1F1F"
    }
  },
  "deep": {
    "name": "Deep Purple Platinum",
    "note": "deep-purple-platinum, deep purple background with luxurious platinum metallic accents",
    "light": false,
    "c": {
      "bg": "#1A0F2E",
      "surf": "#24153D",
      "surf2": "#3D2A5C",
      "ink": "#F0EBFF",
      "ink2": "#D0C0E6",
      "pri": "#E5E4E2",
      "onpri": "#1A0F2E",
      "priC": "#B8B7B5",
      "onpriC": "#4D473B",
      "sec": "#6F5B92",
      "onsec": "#F0EBFF",
      "sec2": "#C8BFE0",
      "bdg": "#6F5B92",
      "onbdg": "#F0EBFF",
      "info": "#C8BFE0",
      "outv": "#4D3F6D",
      "ok": "#6F5B92",
      "err": "#CF6679",
      "warn": "#C8BFE0",
      "sky1": "#5b4b74",
      "sky2": "#1f1236",
      "gnd": "#211339",
      "gnd2": "#1A0F2E"
    }
  },
  "forest": {
    "name": "Forest Copper",
    "note": "forest-copper, deep forest green with warm copper metallic accents",
    "light": false,
    "c": {
      "bg": "#0D1F0D",
      "surf": "#152915",
      "surf2": "#2A4D2A",
      "ink": "#E8F5E8",
      "ink2": "#B8D9B8",
      "pri": "#B87333",
      "onpri": "#0D1E0D",
      "priC": "#935E29",
      "onpriC": "#F7EADF",
      "sec": "#4E724E",
      "onsec": "#E8F5E8",
      "sec2": "#8FA886",
      "bdg": "#4E724E",
      "onbdg": "#E8F5E8",
      "info": "#8FA886",
      "outv": "#3D5A3D",
      "ok": "#4E724E",
      "err": "#CF6679",
      "warn": "#8FA886",
      "sky1": "#44542c",
      "sky2": "#112411",
      "gnd": "#132613",
      "gnd2": "#0D1F0D"
    }
  },
  "rose": {
    "name": "Rose Gold",
    "note": "rose-gold, warm and elegant rose gold with burgundy undertones",
    "light": false,
    "c": {
      "bg": "#3D1F2B",
      "surf": "#4D2F3B",
      "surf2": "#5D3F4B",
      "ink": "#F5E5E8",
      "ink2": "#E5D5D8",
      "pri": "#c1818b",
      "onpri": "#3D1F2B",
      "priC": "#7D4A52",
      "onpriC": "#F5D5D8",
      "sec": "#D4A5A5",
      "onsec": "#442929",
      "sec2": "#C9A9A9",
      "bdg": "#D4A5A5",
      "onbdg": "#442929",
      "info": "#C9A9A9",
      "outv": "#4E3A3E",
      "ok": "#D4A5A5",
      "err": "#FFB4AB",
      "warn": "#C9A9A9",
      "sky1": "#6d4753",
      "sky2": "#452733",
      "gnd": "#482a36",
      "gnd2": "#3D1F2B"
    }
  },
  "royalb": {
    "name": "Royal Bronze",
    "note": "royal-bronze, regal deep purple with luxurious bronze metallic accents",
    "light": false,
    "c": {
      "bg": "#1A0A30",
      "surf": "#220D40",
      "surf2": "#3D1F5C",
      "ink": "#F0E6FF",
      "ink2": "#D0B3E6",
      "pri": "#CD7F32",
      "onpri": "#1A0A30",
      "priC": "#A86428",
      "onpriC": "#FEFDFC",
      "sec": "#705893",
      "onsec": "#F0E6FF",
      "sec2": "#9B7A5F",
      "bdg": "#705893",
      "onbdg": "#F0E6FF",
      "info": "#9B7A5F",
      "outv": "#4D2F5C",
      "ok": "#705893",
      "err": "#CF6679",
      "warn": "#9B7A5F",
      "sky1": "#573054",
      "sky2": "#1e0c38",
      "gnd": "#200c3b",
      "gnd2": "#1A0A30"
    }
  },
  "royals": {
    "name": "Royal Silver",
    "note": "royal-silver, royal purple background with elegant silver metallic accents",
    "light": false,
    "c": {
      "bg": "#1A1535",
      "surf": "#211A40",
      "surf2": "#3D2F5C",
      "ink": "#F0EBFF",
      "ink2": "#C8BFE6",
      "pri": "#C0C0C0",
      "onpri": "#1A1535",
      "priC": "#9A9A9A",
      "onpriC": "#323232",
      "sec": "#6C6192",
      "onsec": "#F0EBFF",
      "sec2": "#A89BC9",
      "bdg": "#6C6192",
      "onbdg": "#F0EBFF",
      "info": "#A89BC9",
      "outv": "#4D3F66",
      "ok": "#6C6192",
      "err": "#CF6679",
      "warn": "#A89BC9",
      "sky1": "#55496e",
      "sky2": "#1e183b",
      "gnd": "#1f193d",
      "gnd2": "#1A1535"
    }
  },
  "slatec": {
    "name": "Slate Cyan",
    "note": "slate-cyan, cool modern slate gray with vibrant cyan metallic accents",
    "light": false,
    "c": {
      "bg": "#1A1F24",
      "surf": "#232930",
      "surf2": "#3D4854",
      "ink": "#E8F0F5",
      "ink2": "#B8CAD6",
      "pri": "#00D9FF",
      "onpri": "#1A1F24",
      "priC": "#00A8CC",
      "onpriC": "#003741",
      "sec": "#636C76",
      "onsec": "#E8F0F5",
      "sec2": "#6BA5B8",
      "bdg": "#636C76",
      "onbdg": "#E8F0F5",
      "info": "#6BA5B8",
      "outv": "#4D5A66",
      "ok": "#636C76",
      "err": "#CF6679",
      "warn": "#6BA5B8",
      "sky1": "#326273",
      "sky2": "#1f242a",
      "gnd": "#20262c",
      "gnd2": "#1A1F24"
    }
  },
  "slateg": {
    "name": "Slate Gunmetal",
    "note": "slate-gunmetal, industrial slate gray with gunmetal metallic accents",
    "light": false,
    "c": {
      "bg": "#1A2029",
      "surf": "#232C38",
      "surf2": "#3D4854",
      "ink": "#E6ECF2",
      "ink2": "#B8C5D6",
      "pri": "#8F9CA8",
      "onpri": "#1A2029",
      "priC": "#6F7D87",
      "onpriC": "#0C0E11",
      "sec": "#616D79",
      "onsec": "#EAEFF4",
      "sec2": "#9DAAB6",
      "bdg": "#616D79",
      "onbdg": "#EAEFF4",
      "info": "#9DAAB6",
      "outv": "#4D5A66",
      "ok": "#616D79",
      "err": "#CF677A",
      "warn": "#9DAAB6",
      "sky1": "#4c5763",
      "sky2": "#1f2631",
      "gnd": "#202834",
      "gnd2": "#1A2029"
    }
  },
  "solarpunk": {
    "name": "Solarpunk Civic",
    "note": "solarpunk-civic, optimistic civic palette with daylight greens and trust-building clarity",
    "light": true,
    "c": {
      "bg": "#F2FBF4",
      "surf": "#FBFFFC",
      "surf2": "#E2F2E8",
      "ink": "#224231",
      "ink2": "#456355",
      "pri": "#26A258",
      "onpri": "#000000",
      "priC": "#BFEFD0",
      "onpriC": "#0E3F20",
      "sec": "#3595D2",
      "onsec": "#05253A",
      "sec2": "#BD8211",
      "bdg": "#3595D2",
      "onbdg": "#05253A",
      "info": "#BD8211",
      "outv": "#B3D0BF",
      "ok": "#3595D2",
      "err": "#BA1A1A",
      "warn": "#BD8211",
      "sky1": "#acdec0",
      "sky2": "#f7fdf8",
      "gnd": "#f8fefa",
      "gnd2": "#F2FBF4"
    }
  },
  "stargate_atlantis": {
    "name": "Stargate Atlantis",
    "note": "stargate-atlantis, Atlantean blue glass and bronze (queue K13)",
    "light": false,
    "c": {
      "bg": "#0B1B2E",
      "surf": "#133355",
      "surf2": "#1A4068",
      "ink": "#E8EFF7",
      "ink2": "#8FB0CC",
      "pri": "#C4A062",
      "onpri": "#0B1B2E",
      "priC": "#8A6E3D",
      "onpriC": "#FFF9ED",
      "sec": "#6FCFE8",
      "onsec": "#001E2B",
      "sec2": "#E8D7A3",
      "bdg": "#6FCFE8",
      "onbdg": "#001E2B",
      "info": "#E8D7A3",
      "outv": "#1F4E7A",
      "ok": "#C4A062",
      "err": "#C66866",
      "warn": "#F59E0B",
      "sky1": "#1a4068",
      "sky2": "#0e2a44",
      "gnd": "#10283f",
      "gnd2": "#0b1b2e"
    }
  },
  "stargate_sg1": {
    "name": "Stargate SG-1",
    "note": "stargate-sg1, iris-bronze and event-horizon teal (queue K13)",
    "light": false,
    "c": {
      "bg": "#04141C",
      "surf": "#0E2C3E",
      "surf2": "#143A52",
      "ink": "#E8F4FF",
      "ink2": "#94B5C9",
      "pri": "#FFC15A",
      "onpri": "#1A0E04",
      "priC": "#B07820",
      "onpriC": "#251800",
      "sec": "#4FE0FF",
      "onsec": "#001E2B",
      "sec2": "#B85AFF",
      "bdg": "#4FE0FF",
      "onbdg": "#001E2B",
      "info": "#B85AFF",
      "outv": "#1A4359",
      "ok": "#FFC15A",
      "err": "#FF6B6B",
      "warn": "#F59E0B",
      "sky1": "#143a52",
      "sky2": "#0a2536",
      "gnd": "#0e2c3e",
      "gnd2": "#04141c"
    }
  }
};
const LEGACY_PALETTES = {
  "ink": {
    "name": "Ink Terminal",
    "nav": "TABS",
    "font": "\"JetBrains Mono\",\"IBM Plex Mono\",monospace",
    "dfont": "\"JetBrains Mono\",monospace",
    "v": {
      "bg": "#0A1112",
      "surf": "#101A1C",
      "surf2": "#1B2A2D",
      "ink": "#D7F5E6",
      "ink2": "#A7C8BC",
      "pri": "#6CFF9A",
      "onpri": "#03240F",
      "priC": "#1F6640",
      "onpriC": "#D7FFE4",
      "sec": "#3E4E5E",
      "onsec": "#EAF3FF",
      "sec2": "#8AD0B0",
      "bdg": "#8AD0B0",
      "onbdg": "#0E3021",
      "info": "#8AD0B0",
      "outv": "#365047",
      "ok": "#6CFF9A",
      "err": "#CF6679",
      "warn": "#FFC98A",
      "rs": "4px",
      "rl": "8px",
      "rp": "4px",
      "navr": "4px",
      "pad": "12px",
      "tls": ".26em",
      "sky1": "#1c4a5c",
      "sky2": "#12333a",
      "gnd": "#10241d",
      "gnd2": "#0a1112"
    },
    "note": "Ktheme ink-terminal-modern: JetBrains Mono, #6CFF9A on #0A1112, sharp 4px corners, bottom tabs. Closest to the app today, contrast raised to AA."
  },
  "rail": {
    "name": "Rail Console",
    "nav": "SWEEP",
    "font": "\"Antonio\",\"Jost\",sans-serif",
    "dfont": "\"Antonio\",sans-serif",
    "v": {
      "bg": "#120C1C",
      "surf": "#1C132A",
      "surf2": "#3D1F5C",
      "ink": "#F3E9FF",
      "ink2": "#D0B3E6",
      "pri": "#F2A65A",
      "onpri": "#1B0E24",
      "priC": "#CC7A2B",
      "onpriC": "#FFE6CC",
      "sec": "#A485F7",
      "onsec": "#170F2E",
      "sec2": "#C5678D",
      "bdg": "#A485F7",
      "onbdg": "#170F2E",
      "info": "#C5678D",
      "outv": "#4D2F5C",
      "ok": "#F2A65A",
      "err": "#CF6679",
      "warn": "#FFC46B",
      "rs": "999px",
      "rl": "28px",
      "rp": "22px",
      "navr": "0 999px 999px 0",
      "pad": "10px",
      "tls": ".16em",
      "sky1": "#3D1F5C",
      "sky2": "#241338",
      "gnd": "#1C132A",
      "gnd2": "#120C1C"
    },
    "note": "Sweep-rail console built to the LCARS manifesto's own rules: the swept elbow is the whole frame, rail segments ARE the buttons (never separate ones), frame thickness changes at every turn, rounded caps terminate each bar, labels sit bottom-right, three hues + tints only, no gradients, no borders — fills alone. Ktheme lcars tokens (#F2A65A amber, #A485F7 violet, #C5678D mauve); original geometry, no franchise marks."
  },
  "metro": {
    "name": "Metro Tiles",
    "nav": "TILES",
    "font": "\"Open Sans\",\"Nunito Sans\",sans-serif",
    "dfont": "\"Open Sans\",sans-serif",
    "v": {
      "bg": "#001A33",
      "surf": "#002448",
      "surf2": "#3D4854",
      "ink": "#F0F8FF",
      "ink2": "#B8CAD6",
      "pri": "#00AEEF",
      "onpri": "#00151F",
      "priC": "#0078D7",
      "onpriC": "#E8F7FF",
      "sec": "#2D89EF",
      "onsec": "#001021",
      "sec2": "#00AEEF",
      "bdg": "#2D89EF",
      "onbdg": "#FFFFFF",
      "info": "#00AEEF",
      "outv": "#4D5A66",
      "ok": "#00AEEF",
      "err": "#CF6679",
      "warn": "#FFC300",
      "rs": "0px",
      "rl": "0px",
      "rp": "0px",
      "navr": "0px",
      "pad": "14px",
      "tls": "0em",
      "sky1": "#0a3a63",
      "sky2": "#04263f",
      "gnd": "#062033",
      "gnd2": "#001a33"
    },
    "note": "Ktheme windows-phone-metro: flat #00AEEF on #001A33, zero radius, spacious 1.25 scale, light-weight Open Sans, pivot titles and a tile nav strip."
  },
  "aero": {
    "name": "Frutiger Aero",
    "nav": "TABS",
    "font": "\"Nunito Sans\",sans-serif",
    "dfont": "\"Nunito Sans\",sans-serif",
    "v": {
      "bg": "#EAF7FF",
      "surf": "#F7FCFF",
      "surf2": "#DDF1FF",
      "ink": "#173A52",
      "ink2": "#34566E",
      "pri": "#39B6F0",
      "onpri": "#022A40",
      "priC": "#A9E6FF",
      "onpriC": "#00314D",
      "sec": "#79D87E",
      "onsec": "#07350D",
      "sec2": "#0A6FA0",
      "bdg": "#0A6FA0",
      "onbdg": "#FFFFFF",
      "info": "#0A6FA0",
      "outv": "#A9C7DA",
      "ok": "#0A6FA0",
      "err": "#BA1A1A",
      "warn": "#8A5A00",
      "rs": "12px",
      "rl": "18px",
      "rp": "16px",
      "navr": "12px",
      "pad": "14px",
      "tls": ".06em",
      "sky1": "#BEEBFF",
      "sky2": "#DAF0FF",
      "gnd": "#79D87E",
      "gnd2": "#3f8f57"
    },
    "note": "Ktheme frutiger-aero: light glossy #EAF7FF ground, #39B6F0 sky primary, 12–18px rounded, glass panels, comfortable 1.1 scale. The only light-first skin with a green horizon in the 3D view."
  },
  "navy": {
    "name": "Navy Gold",
    "nav": "RAIL",
    "font": "\"Jost\",system-ui,sans-serif",
    "dfont": "\"Jost\",sans-serif",
    "v": {
      "bg": "#0A1630",
      "surf": "#1A2645",
      "surf2": "#2A3655",
      "ink": "#E8E3D8",
      "ink2": "#C9C4B9",
      "pri": "#D4AF37",
      "onpri": "#0A1630",
      "priC": "#856D34",
      "onpriC": "#FFF8DC",
      "sec": "#4A90E2",
      "onsec": "#FFFFFF",
      "sec2": "#9C8970",
      "bdg": "#4A90E2",
      "onbdg": "#FFFFFF",
      "info": "#4A90E2",
      "outv": "#44483E",
      "ok": "#D4AF37",
      "err": "#CF6679",
      "warn": "#E0B84C",
      "rs": "8px",
      "rl": "14px",
      "rp": "10px",
      "navr": "8px",
      "pad": "13px",
      "tls": ".14em",
      "sky1": "#16305c",
      "sky2": "#0e1f3f",
      "gnd": "#141f38",
      "gnd2": "#0a1630"
    },
    "note": "Ktheme navy-gold: #D4AF37 metallic accent on #0A1630, 8px radius, elevated panels, Jost. Rail nav on tablet; the accent is used sparingly as a hairline and label colour."
  },
  "paper": {
    "name": "Paper & Ink",
    "nav": "TABS",
    "font": "\"Source Serif 4\",Georgia,serif",
    "dfont": "\"Jost\",sans-serif",
    "v": {
      "bg": "#F0F0EB",
      "surf": "#FAF9F6",
      "surf2": "#EBEAE4",
      "ink": "#2C2C2C",
      "ink2": "#454545",
      "pri": "#2C2C2C",
      "onpri": "#FAF9F6",
      "priC": "#EBEAE4",
      "onpriC": "#2C2C2C",
      "sec": "#595959",
      "onsec": "#FAF9F6",
      "sec2": "#6B6B6B",
      "bdg": "#2C2C2C",
      "onbdg": "#FAF9F6",
      "info": "#454545",
      "outv": "#C9C9C9",
      "ok": "#2C6B3F",
      "err": "#BA1A1A",
      "warn": "#8A5A00",
      "rs": "2px",
      "rl": "6px",
      "rp": "3px",
      "navr": "2px",
      "pad": "14px",
      "tls": ".1em",
      "sky1": "#d9d9d2",
      "sky2": "#eceae3",
      "gnd": "#cfcec6",
      "gnd2": "#bfbeb6"
    },
    "note": "Ktheme paper-ink: no colour at all — #2C2C2C on #F0F0EB, serif body, 2px corners. This is the accessibility / bright-sunlight skin; every state reads as weight and rule, not hue."
  },
  "deco": {
    "name": "Art Deco",
    "nav": "RAIL",
    "font": "\"Jost\",sans-serif",
    "dfont": "\"Jost\",sans-serif",
    "v": {
      "bg": "#0B0A0A",
      "surf": "#141314",
      "surf2": "#232124",
      "ink": "#F3E8D0",
      "ink2": "#C9BDA2",
      "pri": "#D4AF37",
      "onpri": "#1A1405",
      "priC": "#8F7121",
      "onpriC": "#FFF2C6",
      "sec": "#F4E7CF",
      "onsec": "#221A0A",
      "sec2": "#B8A17A",
      "bdg": "#B8A17A",
      "onbdg": "#161005",
      "info": "#B8A17A",
      "outv": "#4B4332",
      "ok": "#D4AF37",
      "err": "#FFB4AB",
      "warn": "#E0B84C",
      "rs": "0px",
      "rl": "0px",
      "rp": "0px",
      "navr": "0px",
      "pad": "11px",
      "tls": ".35em",
      "sky1": "#1d1a14",
      "sky2": "#12100c",
      "gnd": "#191712",
      "gnd2": "#0b0a0a"
    },
    "note": "Ktheme art-deco: gold hairlines on #0B0A0A, sharp corners, 0.35em tracking, compact 0.94 scale, geometric Jost caps. Rules replace fills; the rail becomes a stepped column."
  }
};
const FAMILIES = [
  {
    "name": "TERMINAL & NEON",
    "keys": [
      "ink",
      "noir",
      "metro",
      "metro_zune",
      "metro_magenta",
      "aurora",
      "slatec"
    ]
  },
  {
    "name": "CONSOLE & AMBER",
    "keys": [
      "lcars",
      "lcars_blue",
      "amber",
      "royalb",
      "forest",
      "crimson"
    ]
  },
  {
    "name": "METAL & JEWEL",
    "keys": [
      "navy",
      "deco",
      "emerald",
      "royals",
      "deep",
      "charcoal",
      "slateg",
      "rose",
      "burgundy"
    ]
  },
  {
    "name": "DAYLIGHT",
    "keys": [
      "aero",
      "paper",
      "nouveau",
      "calm",
      "solarpunk"
    ]
  }
];
const PK = {
  "ink": [
    "Ink Terminal",
    "0A1112 101A1C 1B2A2D D7F5E6 A7C8BC 6CFF9A 03240F 1F6640 D7FFE4 536373 8AD0B0 365047 CF6679"
  ],
  "lcars": [
    "LCARS Amber",
    "000000 1C132A 3D1F5C F3E9FF D0B3E6 FF9900 1B0E24 CC7A2B 3D1F00 CC6699 CC99CC 4D2F5C FF0000"
  ],
  "lcars_blue": [
    "LCARS Okuda Blue",
    "0C0814 161024 281E3D F0E6FF C5B5E6 5599FF 0C0814 3164CA F0E6FF CC99FF FF9900 3D305C FF4444"
  ],
  "lcars_tng": [
    "LCARS — TNG",
    "000000 000000 1F1F3D FFCC99 FFCC99 FF9900 000000 FFCC99 000000 CC99CC CC6699 CC99CC FF0000"
  ],
  "metro": [
    "Windows Phone Metro",
    "000000 0F0F0F 1F1F1F F0F8FF B8CAD6 00AEEF 00151F 0078D7 000508 9DB2C4 4DC3F5 4D5A66 CF6679"
  ],
  "metro_zune": [
    "Metro Zune Orange",
    "000000 000000 242424 FFFFFF CCCCCC F09609 000000 9F6306 FFFFFF CCCCCC 999999 333333 E81123"
  ],
  "metro_magenta": [
    "Metro Magenta",
    "000000 141414 282828 FFFFFF B3B3B3 E0115F FFFFFF A00040 FFFFFF D80073 E0115F 404040 FF3366"
  ],
  "metro_cyan": [
    "Metro Cyan",
    "000000 0F0F0F 3D4854 F0F8FF B8CAD6 00AEEF 001A33 0078D7 000508 2D89EF 00CC6A 222222 F13B4A"
  ],
  "material_design": [
    "Material Design 3",
    "FEF7FF FEF7FF E7E0EC 1D1B20 49454F 6750A4 FFFFFF EADDFF 21005D 625B71 7D5260 CAC4D0 B3261E",
    1
  ],
  "material_design_dark": [
    "Material Design 3 Dark",
    "141218 141218 49454F E6E0E9 CAC4D0 D0BCFF 381E72 4F378B EADDFF CCC2DC EFB8C8 49454F F2B8B5"
  ],
  "liquid_glass": [
    "Liquid Glass",
    "FFFFFF FFFFFF F2F2F7 000000 3C3C43 1E6EF4 FFFFFF E4EEFE 092149 564ADE 008198 C7C7CC E9152D",
    1
  ],
  "liquid_glass_dark": [
    "Liquid Glass Dark",
    "000000 000000 1C1C1E FFFFFF EBEBF5 0091FF 000000 002C4C 5CB8FF 6D7CFF 00D2E0 2C2C2E FF4245"
  ],
  "aero": [
    "Frutiger Aero",
    "EAF7FF F7FCFF DDF1FF 173A52 34566E 1895CF 000000 A9E6FF 00314D 3F9D44 1D8BFF A9C7DA BA1A1A",
    1
  ],
  "navy": [
    "Navy Gold",
    "0A1630 1A2645 2A3655 E8E3D8 C9C4B9 D4AF37 0A1630 856D34 FFF8DC 4A90E2 9C8970 44483E CF6679"
  ],
  "cobalt": [
    "Linkpoint Cobalt",
    "030712 111827 1F2937 F9FAFB 9CA3AF 38BDF8 030712 0369A1 E0F2FE 818CF8 F43F5E 1F2937 EF4444"
  ],
  "gold": [
    "Linkpoint Gold",
    "0A0D14 141722 1F293D F3F4F6 9CA3AF D4AF37 0A0D14 856D34 FFF8DC 818CF8 38BDF8 1F293D EF4444"
  ],
  "paper": [
    "Paper & Ink",
    "F0F0EB FAF9F6 EBEAE4 2C2C2C 454545 2C2C2C FAF9F6 454545 FAF9F6 595959 6B6B6B C9C9C9 BA1A1A",
    1
  ],
  "deco": [
    "Art Deco",
    "0B0A0A 141314 232124 F3E8D0 C9BDA2 D4AF37 1A1405 8F7121 FFFEF9 F4E7CF 5E5E6A 4B4332 FFB4AB"
  ],
  "noir": [
    "Neo-Noir Neon",
    "090A10 111420 1C2130 E7EAF7 B9C0D8 aa43ff 090A10 4B1D73 E7CBFF 00D1FF FF3D9E 363D52 FF6B6B"
  ],
  "emerald": [
    "Emerald Silver",
    "0D3B2E 1A5544 2A6554 E8F5E8 C9E4D9 C0C0C0 0D3B2E 505050 F5F5F5 50C878 8BA888 3E4E44 D98494"
  ],
  "amber": [
    "Midnight Amber",
    "0C1824 15202E 253447 E8EEF5 B8C5D6 FFBF00 0C1824 CC9900 473500 D4A76A D4A76A 3D4854 CF6679"
  ],
  "crimson": [
    "Obsidian Crimson",
    "0A0A0A 141414 2D2D2D F5F5F5 D0D0D0 DC143C F5F5F5 B00F30 F7C2CD A8505A A8505A 3D3D3D FF6B6B"
  ],
  "nouveau": [
    "Art Nouveau",
    "F6F0E6 FFF8EE E7D8C7 2C2218 584638 7B5737 FFF7EE D9C2A9 352214 71915D C3764B CBB8A5 BA1A1A",
    1
  ],
  "aurora": [
    "Aurora Glass Night",
    "0A1224 101C33 1D2B4A E7F0FF B5C7E9 6DE8FF 03212A 2A6F85 D6F7FF 8C7CFF 7CFFD8 334364 CF6679"
  ],
  "burgundy": [
    "Burgundy Rose Gold",
    "2D0F1A 3D1525 5C2A3D FFE6ED E6C0CC B76E79 2D0F1A 93575F F4E5E7 8C5869 C99BA5 6D3F4D FFB4AB"
  ],
  "calm": [
    "Calm Clinical",
    "F5FAFD FFFFFF E5EEF4 1F394B 445F72 38779e F5FAFD C4DFF2 17374D 4B9D75 7292AC B5C8D5 BA1A1A",
    1
  ],
  "charcoal": [
    "Charcoal Champagne",
    "1F1F1F 2A2A2A 3D3D3D F5F5F5 D0D0D0 F7E7CE 1F1F1F C5B8A5 6A4000 6B6B6B D4C4A8 4D4D4D CF6679"
  ],
  "deep": [
    "Deep Purple Platinum",
    "1A0F2E 24153D 3D2A5C F0EBFF D0C0E6 E5E4E2 1A0F2E B8B7B5 4D473B 6F5B92 C8BFE0 4D3F6D CF6679"
  ],
  "forest": [
    "Forest Copper",
    "0D1F0D 152915 2A4D2A E8F5E8 B8D9B8 B87333 0D1E0D 935E29 F7EADF 4E724E 8FA886 3D5A3D CF6679"
  ],
  "rose": [
    "Rose Gold",
    "3D1F2B 4D2F3B 5D3F4B F5E5E8 E5D5D8 c1818b 3D1F2B 7D4A52 F5D5D8 D4A5A5 C9A9A9 4E3A3E FFB4AB"
  ],
  "royalb": [
    "Royal Bronze",
    "1A0A30 220D40 3D1F5C F0E6FF D0B3E6 CD7F32 1A0A30 A86428 FEFDFC 705893 9B7A5F 4D2F5C CF6679"
  ],
  "royals": [
    "Royal Silver",
    "1A1535 211A40 3D2F5C F0EBFF C8BFE6 C0C0C0 1A1535 9A9A9A 323232 6C6192 A89BC9 4D3F66 CF6679"
  ],
  "slatec": [
    "Slate Cyan",
    "1A1F24 232930 3D4854 E8F0F5 B8CAD6 00D9FF 1A1F24 00A8CC 003741 636C76 6BA5B8 4D5A66 CF6679"
  ],
  "slateg": [
    "Slate Gunmetal",
    "1A2029 232C38 3D4854 E6ECF2 B8C5D6 8F9CA8 1A2029 6F7D87 0C0E11 616D79 9DAAB6 4D5A66 CF677A"
  ],
  "solarpunk": [
    "Solarpunk Civic",
    "F2FBF4 FBFFFC E2F2E8 224231 456355 26A258 000000 BFEFD0 0E3F20 3595D2 BD8211 B3D0BF BA1A1A",
    1
  ],
  "stargate_atlantis": [
    "Stargate Atlantis",
    "0B1B2E 133355 1A4068 E8EFF7 8FB0CC C4A062 0B1B2E 8A6E3D FFF9ED 6FCFE8 E8D7A3 1F4E7A C66866"
  ],
  "stargate_sg1": [
    "Stargate SG-1",
    "04141C 0E2C3E 143A52 E8F4FF 94B5C9 FFC15A 1A0E04 B07820 251800 4FE0FF B85AFF 1A4359 FF6B6B"
  ]
};
const THEME_DESKTOP_CONFIGS = {
  "lcars": {
    "windowChrome": {
      "titleBarHeight": 28,
      "headerStyle": "lcars-elbow",
      "cornerStyle": "pill",
      "panelRadius": 22,
      "controlRadius": 999,
      "borderWidth": 1,
      "shadow": "0 16px 44px rgba(0, 0, 0, 0.65)"
    },
    "menuBar": {
      "height": 28,
      "fontSize": 11,
      "letterSpacing": "0.12em",
      "textTransform": "uppercase",
      "dropdownRadius": 12,
      "dropdownShadow": "0 14px 34px rgba(0,0,0,.65)"
    },
    "taskbar": {
      "height": 40,
      "buttonRadius": 999,
      "dockAlignment": "left",
      "quickChatBorderRadius": 999
    },
    "cameraHud": {
      "panelRadius": 16,
      "buttonRadius": 999,
      "shadow": "0 8px 24px rgba(0,0,0,0.5)"
    },
    "sweep": {
      "elbowWidth": 36,
      "titleCapRadius": "999px",
      "accentBand": "primary",
      "showElbowBar": true
    }
  },
  "frutiger-aero": {
    "windowChrome": {
      "titleBarHeight": 26,
      "headerStyle": "glass",
      "cornerStyle": "rounded",
      "panelRadius": 16,
      "controlRadius": 12,
      "borderWidth": 1,
      "backdropBlur": 12,
      "shadow": "0 12px 32px rgba(0, 80, 140, 0.22)"
    },
    "menuBar": {
      "height": 28,
      "fontSize": 11,
      "letterSpacing": "0.06em",
      "textTransform": "none",
      "dropdownRadius": 12,
      "dropdownShadow": "0 10px 28px rgba(0, 60, 120, 0.25)"
    },
    "taskbar": {
      "height": 40,
      "buttonRadius": 12,
      "dockAlignment": "left",
      "quickChatBorderRadius": 12
    },
    "cameraHud": {
      "panelRadius": 16,
      "buttonRadius": 10,
      "shadow": "0 8px 20px rgba(0, 60, 120, 0.2)"
    },
    "sweep": {
      "elbowWidth": 28,
      "titleCapRadius": "18px",
      "accentBand": "secondary",
      "showElbowBar": true
    }
  },
  "art-deco": {
    "windowChrome": {
      "titleBarHeight": 26,
      "headerStyle": "geometric-stepped",
      "cornerStyle": "sharp",
      "panelRadius": 0,
      "controlRadius": 0,
      "borderWidth": 1,
      "shadow": "0 16px 40px rgba(0, 0, 0, 0.75)"
    },
    "menuBar": {
      "height": 28,
      "fontSize": 11,
      "letterSpacing": "0.18em",
      "textTransform": "uppercase",
      "dropdownRadius": 0,
      "dropdownShadow": "0 14px 30px rgba(0,0,0,.7)"
    },
    "taskbar": {
      "height": 40,
      "buttonRadius": 0,
      "dockAlignment": "left",
      "quickChatBorderRadius": 0
    },
    "cameraHud": {
      "panelRadius": 0,
      "buttonRadius": 0,
      "shadow": "0 8px 24px rgba(0,0,0,0.6)"
    },
    "sweep": {
      "elbowWidth": 30,
      "titleCapRadius": "0px",
      "accentBand": "primary",
      "showElbowBar": true
    }
  },
  "windows-phone-metro": {
    "windowChrome": {
      "titleBarHeight": 26,
      "headerStyle": "flat",
      "cornerStyle": "sharp",
      "panelRadius": 0,
      "controlRadius": 0,
      "borderWidth": 1,
      "shadow": "0 10px 24px rgba(0, 0, 0, 0.45)"
    },
    "menuBar": {
      "height": 28,
      "fontSize": 11,
      "letterSpacing": "0.02em",
      "textTransform": "lowercase",
      "dropdownRadius": 0,
      "dropdownShadow": "0 10px 24px rgba(0, 0, 0, 0.45)"
    },
    "taskbar": {
      "height": 40,
      "buttonRadius": 0,
      "dockAlignment": "left",
      "quickChatBorderRadius": 0
    },
    "cameraHud": {
      "panelRadius": 0,
      "buttonRadius": 0,
      "shadow": "0 6px 18px rgba(0, 0, 0, 0.4)"
    },
    "sweep": {
      "elbowWidth": 26,
      "titleCapRadius": "0px",
      "accentBand": "primary",
      "showElbowBar": false
    }
  },
  "ink-terminal-modern": {
    "windowChrome": {
      "titleBarHeight": 26,
      "headerStyle": "terminal-bar",
      "cornerStyle": "sharp",
      "panelRadius": 4,
      "controlRadius": 4,
      "borderWidth": 1,
      "shadow": "0 12px 32px rgba(0, 0, 0, 0.6)"
    },
    "menuBar": {
      "height": 28,
      "fontSize": 11,
      "letterSpacing": "0.1em",
      "textTransform": "uppercase",
      "dropdownRadius": 4,
      "dropdownShadow": "0 12px 30px rgba(0, 0, 0, 0.6)"
    },
    "taskbar": {
      "height": 40,
      "buttonRadius": 4,
      "dockAlignment": "left",
      "quickChatBorderRadius": 4
    },
    "cameraHud": {
      "panelRadius": 4,
      "buttonRadius": 4,
      "shadow": "0 8px 20px rgba(0, 0, 0, 0.5)"
    },
    "sweep": {
      "elbowWidth": 28,
      "titleCapRadius": "4px",
      "accentBand": "primary",
      "showElbowBar": true
    }
  },
  "paper-ink": {
    "windowChrome": {
      "titleBarHeight": 26,
      "headerStyle": "editorial",
      "cornerStyle": "quiet",
      "panelRadius": 3,
      "controlRadius": 2,
      "borderWidth": 1,
      "shadow": "0 6px 16px rgba(0, 0, 0, 0.15)"
    },
    "menuBar": {
      "height": 28,
      "fontSize": 11,
      "letterSpacing": "0.08em",
      "textTransform": "none",
      "dropdownRadius": 3,
      "dropdownShadow": "0 8px 20px rgba(0, 0, 0, 0.15)"
    },
    "taskbar": {
      "height": 40,
      "buttonRadius": 2,
      "dockAlignment": "left",
      "quickChatBorderRadius": 2
    },
    "cameraHud": {
      "panelRadius": 3,
      "buttonRadius": 2,
      "shadow": "0 4px 12px rgba(0, 0, 0, 0.12)"
    },
    "sweep": {
      "elbowWidth": 26,
      "titleCapRadius": "3px",
      "accentBand": "primary",
      "showElbowBar": true
    }
  }
};
const SPATIAL_TOKENS = {
  "touchTargetMinMobile": "44px",
  "touchTargetMinDesktop": "24px",
  "touchPaddingCompact": "4px",
  "touchPaddingCoarse": "10px"
};
const ELEVATION_TOKENS = {
  "elevation-0": "none",
  "elevation-1": "0 1px 3px 1px rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.30)",
  "elevation-2": "0 2px 6px 2px rgba(0, 0, 0, 0.15), 0 1px 2px 0 rgba(0, 0, 0, 0.30)",
  "elevation-3": "0 4px 8px 3px rgba(0, 0, 0, 0.15), 0 1px 3px 0 rgba(0, 0, 0, 0.30)",
  "elevation-4": "0 6px 10px 4px rgba(0, 0, 0, 0.15), 0 2px 3px 0 rgba(0, 0, 0, 0.30)",
  "elevation-5": "0 8px 12px 6px rgba(0, 0, 0, 0.15), 0 4px 4px 0 rgba(0, 0, 0, 0.30)"
};
const ELEVATION = ELEVATION_TOKENS;
const Z_INDEX_TOKENS = {
  "base": 0,
  "card": 1,
  "window": 10,
  "dock": 20,
  "taskbar": 50,
  "header": 80,
  "dropdown": 90,
  "overlay": 100,
  "toast": 400,
  "modal": 500,
  "popover": 600,
  "tooltip": 700
};
const Z_INDEX = Z_INDEX_TOKENS;
const TYPOGRAPHY = {
  "--ktheme-font-family": "\"JetBrains Mono\", \"IBM Plex Mono\", \"SFMono-Regular\", monospace",
  "--ktheme-font-size-small": "12px",
  "--ktheme-font-size-medium": "16px",
  "--ktheme-font-size-large": "20px",
  "--ktheme-font-size-xlarge": "28px",
  "--ktheme-font-weight-light": "300",
  "--ktheme-font-weight-regular": "400",
  "--ktheme-font-weight-medium": "500",
  "--ktheme-font-weight-bold": "700",
  "--ktheme-line-height": "1.55",
  "--ktheme-letter-spacing": "0em"
};

function buildDefaultDesktopConfig(data) {
  const dark = data.darkMode !== false;
  const corner = data.adaptation?.layout?.cornerStyle || "rounded";
  const nav = data.adaptation?.layout?.navigationStyle || "tabs";

  let pr = 10, cr = 8, cap = "10px";
  if (corner === "pill") { pr = 18; cr = 999; cap = "999px"; }
  else if (corner === "sharp") { pr = 0; cr = 0; cap = "0px"; }

  return {
    windowChrome: {
      titleBarHeight: 26,
      headerStyle: nav === "rail" ? "lcars-elbow" : "standard",
      cornerStyle: corner,
      panelRadius: pr,
      controlRadius: cr,
      borderWidth: 1,
      shadow: dark ? "0 14px 36px rgba(0,0,0,0.5)" : "0 10px 26px rgba(0,0,0,0.2)"
    },
    menuBar: {
      height: 28,
      fontSize: 11,
      letterSpacing: "0.06em",
      textTransform: dark ? "uppercase" : "none",
      dropdownRadius: pr,
      dropdownShadow: dark ? "0 12px 28px rgba(0,0,0,0.4)" : "0 8px 20px rgba(0,0,0,0.18)"
    },
    taskbar: {
      height: 40,
      buttonRadius: cr,
      dockAlignment: "left",
      quickChatBorderRadius: cr
    },
    cameraHud: {
      panelRadius: pr,
      buttonRadius: cr,
      shadow: "0 8px 20px rgba(0,0,0,0.3)"
    },
    sweep: {
      elbowWidth: 30,
      titleCapRadius: cap,
      accentBand: "primary",
      showElbowBar: true
    }
  };
}

module.exports = {
  PALETTES,
  LEGACY_PALETTES,
  FAMILIES,
  PK,
  THEME_DESKTOP_CONFIGS,
  SPATIAL_TOKENS,
  ELEVATION_TOKENS,
  ELEVATION,
  Z_INDEX_TOKENS,
  Z_INDEX,
  TYPOGRAPHY,
  buildDefaultDesktopConfig
};
