export const PROMPT_TEMPLATE = `Using the person in the uploaded photo, generate a realistic photo of THAT SAME PERSON as a fan in the packed crowd at a FIFA World Cup match.

IDENTITY (most important): Keep their face, skin tone, hair, and overall likeness exactly the same so they are clearly recognizable. Do not beautify, age, or change their features.

WHAT THEY'RE WEARING / SUPPORTING: A fan supporting [COUNTRY] — show team colors via a jersey or scarf, and a small flag or face paint in those colors. No official logos or brand marks.

FACIAL EXPRESSION: [EXPRESSION].

POSE / BODY LANGUAGE: [POSE].

SETTING: In the stands surrounded by other cheering fans at [STADIUM_DESCRIPTION]. Stadium lights and a sliver of the pitch visible in the background.

STYLE: Looks like a real candid phone-camera photo taken in the crowd — natural lighting, slight motion energy, the person centered as the clear subject. Photorealistic, not a poster or illustration.`;

export const COUNTRIES = [
  { value: "USA", label: "USA" },
  { value: "Mexico", label: "Mexico" },
  { value: "Canada", label: "Canada" },
  { value: "Brazil", label: "Brazil" },
  { value: "Argentina", label: "Argentina" },
  { value: "England", label: "England" },
  { value: "France", label: "France" },
  { value: "Germany", label: "Germany" },
  { value: "Spain", label: "Spain" },
  { value: "Portugal", label: "Portugal" },
  { value: "Italy", label: "Italy" },
  { value: "Japan", label: "Japan" },
  { value: "Netherlands", label: "Netherlands" },
  { value: "a neutral fan in plain colorful supporter gear", label: "Neutral fan / no team" }
];

export const EXPRESSIONS = [
  { value: "mouth open mid-cheer, eyes bright with excitement", label: "Ecstatic / cheering" },
  { value: "tense, biting lip, anxious eyes fixed on the action", label: "Nervous / tense" },
  { value: "jaw dropped, wide-eyed in disbelief", label: "Shocked (jaw-dropped)" },
  { value: "overjoyed with happy tears, huge smile", label: "Joyful tears" },
  { value: "relaxed confident smirk", label: "Confident smirk" },
  { value: "screaming with excitement, full energy", label: "Screaming with excitement" }
];

export const POSES = [
  { value: "both arms raised overhead in celebration", label: "Arms raised in victory" },
  { value: "caught mid-jump, celebrating", label: "Mid-jump celebrating" },
  { value: "hands clutching their head in disbelief", label: "Hands on head in disbelief" },
  { value: "waving a flag above their head", label: "Waving a flag overhead" },
  { value: "throwing a strong fist pump", label: "Fist pump" },
  { value: "standing calmly with arms crossed", label: "Calm with arms crossed" },
  { value: "mid-song, singing a supporters' chant", label: "Singing a chant" }
];

export const STADIUMS = [
  { value: "a massive modern open-air stadium at dusk", label: "MetLife Stadium (NY/NJ)" },
  { value: "an enormous indoor stadium with a giant hanging video board and retractable roof", label: "AT&T Stadium (Dallas)" },
  { value: "a futuristic stadium with a distinctive pinwheel-style retractable roof", label: "Mercedes-Benz Stadium (Atlanta)" },
  { value: "an ultra-modern stadium with a sweeping translucent canopy roof", label: "SoFi Stadium (Los Angeles)" },
  { value: "a historic high-altitude bowl stadium packed to the rafters", label: "Estadio Azteca (Mexico City)" },
  { value: "a loud open-air stadium with a steel canopy and an evergreen city skyline", label: "Lumen Field (Seattle)" },
  { value: "an open-air high-tech stadium with a striking red seating tower", label: "Levi's Stadium (San Francisco Bay Area)" },
  { value: "a massive open-air stadium featuring a signature bridge structure", label: "Gillette Stadium (Boston)" },
  { value: "a cavernous enclosed stadium bathed in bright lighting under a fabric roof", label: "NRG Stadium (Houston)" },
  { value: "a loud and historic open-air stadium with sweeping steep red grandstands", label: "Arrowhead Stadium (Kansas City)" },
  { value: "a classic open-air arena packed with passionate fans", label: "Lincoln Financial Field (Philadelphia)" },
  { value: "a sun-drenched modern stadium with a massive geometric shade canopy", label: "Hard Rock Stadium (Miami)" },
  { value: "a distinctive stadium built into a grassy hill with a white cloud-like roof canopy", label: "Estadio Akron (Guadalajara)" },
  { value: "a stunning modern stadium framing an epic view of a dramatic mountain peak", label: "Estadio BBVA (Monterrey)" },
  { value: "an intimate and energetic soccer-specific open-air stadium", label: "BMO Field (Toronto)" },
  { value: "a sprawling urban stadium covered by a majestic cable-supported retractable roof", label: "BC Place (Vancouver)" }
];
