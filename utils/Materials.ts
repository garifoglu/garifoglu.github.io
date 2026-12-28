// Learning materials I designed. To add a new one, put its picture in public/images/materials
// and add an entry to this list.
export type Material = {
  title: string;
  meta: string;
  desc: string;
  points: string[];
  madeWith: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageCredit?: { text: string; license: string; url: string };
  url: string; // opens in a new tab
  source?: string;
  note?: string;
};

export const materials: Material[] = [
  {
    title: "Ship Propellers",
    meta: "Sample eLearning course · about 30 minutes",
    desc: "A short interactive course for people who work on ships or are about to.",
    points: [
      "Six topics, unlocked in order, with a question and feedback after each.",
      "Sliders and drawings that respond to speed, pitch and depth.",
      "A ten-question final quiz.",
    ],
    madeWith:
      "Pages and buttons made in Lectora. The interactions and the quiz are written in HTML, CSS and JavaScript.",
    tags: ["Lectora", "HTML", "CSS", "JavaScript"],
    image: "/images/materials/ship-propellers.jpg",
    imageAlt: "Cover page of the Ship Propellers course",
    imageCredit: {
      text: "Propeller photo: Avaholic",
      license: "CC BY-SA 4.0",
      url: "https://creativecommons.org/licenses/by-sa/4.0/",
    },
    url: "https://garifoglu.github.io/LectoraShipPropellers/",
    source: "https://github.com/garifoglu/LectoraShipPropellers",
    note: "Made with a trial version of Lectora. Click OK on the notice to start.",
  },
];
