const logoFiles = [
  "Albert Einstein High School.webp",
  "Bethesda-Chevy Chase High School.webp",
  "Clarksburg High School.webp",
  "Colonel Zadok Magruder High School.webp",
  "Damascus High School.webp",
  "Gaithersburg Sr High School.webp",
  "James Hubert Blake High School.webp",
  "John F Kennedy High School.webp",
  "Montgomery Blair High School.webp",
  "Northwest High School.webp",
  "Northwood High School.webp",
  "Poolesville High School.webp",
  "Quince Orchard High School.webp",
  "Richard Montgomery High School.webp",
  "Seneca Valley High School.webp",
  "Sherwood High School.webp",
  "Springbrook High School.webp",
  "Walt Whitman High School.webp",
  "Walter Johnson High School.webp",
  "Winston Churchill High School.webp"
];

export const zoneLogos = logoFiles.map((file) => ({
  name: file.slice(0, file.lastIndexOf(".")),
  src: "/images/athletic-zone/" + encodeURIComponent(file),
}));
