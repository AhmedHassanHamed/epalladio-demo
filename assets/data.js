/* Epalladio Art Workshop — store preview data.
   Titles, prices and photographs come from the workshop's own Etsy listings. */

const PRODUCTS = [
  {
    id: "865580549",
    name: "Small Oil Lamp",
    price: 70.54,
    cat: "lamps",
    blurb: "Hand-pressed clay lamp, modelled on the small oil lamps of the Holy Land.",
    desc: ["A small hand-pressed lamp in warm terracotta, made the way the originals were: two halves pressed in a mould, joined and burnished by hand. Fill the spout with olive oil, light the wick, and it gives the low, steady light these lamps have given for two thousand years."],
    images: ["865580549-1", "865580549-2", "865580549-3", "865580549-4"]
  },
  {
    id: "851667184",
    name: "Ancient Greek Oil Lamp",
    price: 80.62,
    cat: "lamps",
    blurb: "A closed-body Greek lamp with a raised handle and a single filling hole.",
    desc: ["One of the workshop's oldest shapes: a wheel-thrown body with a pinched spout, a raised loop handle and a single filling hole. Modelled on lamps from the classical period and finished in a warm terracotta slip."],
    images: ["851667184-1", "851667184-2", "851667184-3", "851667184-4"]
  },
  {
    id: "865575885",
    name: "Jewish Oil Lamp",
    price: 75.58,
    cat: "lamps",
    blurb: "A wheel-made lamp of the Second Temple period, with a wide spout.",
    desc: ["A replica of the oil lamps used in Judaea two thousand years ago, with the wide pinched spout and rounded body that made them practical for everyday use. Handmade in stoneware clay and left unglazed."],
    images: ["865575885-1", "865575885-2", "865575885-3", "865575885-4"]
  },
  {
    id: "865558419",
    name: "Hanging Oil Lamp",
    price: 125.97,
    cat: "lamps",
    blurb: "A suspended clay lamp on chains, for the table or the garden.",
    desc: ["A shallow clay dish hung on brass chain, made to hold oil and several wicks. Modelled on the hanging lamps of the ancient Mediterranean and equally at home over a table or in a garden at dusk."],
    images: ["865558419-1", "865558419-2", "865558419-3", "865558419-4"]
  },
  {
    id: "1432691432",
    name: "Eight-Flame Table Lamp",
    price: 141.09,
    cat: "lamps",
    blurb: "An eight-wick lamp for the table, after the ancient Greek lampstand.",
    desc: ["Eight pinched spouts around a single oil reservoir, on a turned foot. Modelled on the multi-flame lamps of the Greek household. Each spout takes its own wick, so the lamp throws a ring of small flames."],
    images: ["1432691432-1", "1432691432-2", "1432691432-3", "1432691432-4"]
  },
  {
    id: "1656915760",
    name: "Cycladic Plates Set",
    price: 163.76,
    cat: "tableware",
    blurb: "A set of stoneware plates with Cycladic figures pressed into the rim.",
    desc: ["Wheel-thrown stoneware plates with a Cycladic figure pressed into the rim, glazed in a pale celadon that pools in the lines. Made to be used: oven, microwave and dishwasher safe."],
    images: ["1656915760-1", "1656915760-2", "1656915760-3", "1656915760-4"]
  },
  {
    id: "796652145",
    name: "Plate & Bowl Set",
    price: 155.37,
    cat: "tableware",
    blurb: "Dinner plates and a serving bowl in the workshop's pale glaze.",
    desc: ["A full place setting in the workshop's Cycladic line: dinner plates and a wide serving bowl, thrown in stoneware and glazed in a soft celadon with a hand-cut rim."],
    images: ["796652145-1", "796652145-2"]
  },
  {
    id: "849587260",
    name: "Plate Set of Two",
    price: 88.18,
    cat: "tableware",
    blurb: "Two terracotta plates with a hand-cut rim.",
    desc: ["Two plates in unglazed terracotta with a hand-cut rim, finished with a clear food-safe glaze inside. The colour of the clay does most of the work."],
    images: ["849587260-1", "849587260-2", "849587260-3", "849587260-4"]
  },
  {
    id: "782418032",
    name: "Soup Bowls Set",
    price: 100.78,
    cat: "tableware",
    blurb: "Two-handled soup bowls, Greek shape, stoneware body.",
    desc: ["Two soup bowls with the small loop handles of the Greek skyphos, thrown in stoneware and glazed in a pale green celadon. Deep enough for soup, wide enough for pasta."],
    images: ["782418032-1", "782418032-2", "782418032-3", "782418032-4"]
  },
  {
    id: "796688831",
    name: "Water Pitcher",
    price: 134.37,
    cat: "drinkware",
    blurb: "A tall pitcher with a cut lip and a pulled handle.",
    desc: ["A tall water jug thrown in stoneware with a cut pouring lip and a pulled handle. Glazed inside and out in a matte sand tone that shows the throwing rings."],
    images: ["796688831-1", "796688831-2", "796688831-3", "796688831-4"]
  },
  {
    id: "782815500",
    name: "Water Cups Set",
    price: 85.66,
    cat: "drinkware",
    blurb: "Four tumblers in the Cycladic line.",
    desc: ["Four stoneware tumblers with a pressed meander band, glazed in the workshop's celadon. Made to sit next to the pitchers."],
    images: ["782815500-1", "782815500-2", "782815500-3", "782815500-4"]
  },
  {
    id: "782798994",
    name: "Wine Pitcher",
    price: 130.17,
    cat: "drinkware",
    blurb: "A narrow-necked pitcher for wine or water.",
    desc: ["A wine pitcher with a narrow neck and a generous belly, thrown in stoneware and glazed in a warm sand tone. The shape is taken from Greek wine jugs."],
    images: ["782798994-1", "782798994-2", "782798994-3", "782798994-4"]
  },
  {
    id: "796670163",
    name: "Teapot",
    price: 100.78,
    cat: "coffee",
    blurb: "A stoneware teapot with a built-in strainer.",
    desc: ["A stoneware teapot with a built-in strainer at the base of the spout, glazed in a pale celadon. Thrown in two parts and joined by hand."],
    images: ["796670163-1", "796670163-2", "796670163-3", "796670163-4"]
  },
  {
    id: "863358035",
    name: "Pour-Over Coffee Set",
    price: 88.18,
    cat: "coffee",
    blurb: "A ceramic dripper and server for filter coffee.",
    desc: ["A pour-over set: a ceramic cone dripper with a single hole and a matching server, both thrown in stoneware and glazed in the workshop's celadon."],
    images: ["863358035-1", "863358035-2", "863358035-3", "863358035-4"]
  },
  {
    id: "796682963",
    name: "Cream & Sugar Set",
    price: 100.78,
    cat: "coffee",
    blurb: "A small jug and a lidded sugar bowl.",
    desc: ["A cream jug and a lidded sugar bowl in stoneware, glazed in a pale celadon. Small pieces that finish a table."],
    images: ["796682963-1", "796682963-2", "796682963-3", "796682963-4"]
  },
  {
    id: "4386837320",
    name: "Large Mug Set",
    price: 85.66,
    cat: "cups",
    blurb: "Two large stoneware mugs, Cycladic band.",
    desc: ["Two generous stoneware mugs with a pressed meander band, glazed in celadon inside and out. Made for the first coffee of the day."],
    images: ["4386837320-1", "4386837320-2", "4386837320-3", "4386837320-4"]
  },
];

const CATEGORIES = [{ id: "all", label: "All pieces" }, { id: "lamps", label: "Oil lamps" }, { id: "tableware", label: "Tableware" }, { id: "drinkware", label: "Pitchers & cups" }, { id: "coffee", label: "Coffee & tea" }, { id: "cups", label: "Mugs" }];

