export const products = [
  {
    id: "original-citrus",
    line: "Original",
    flavor: "Citrus",
    name: "REP Original Citrus",
    callout: "Nicotine-Free",
    pouches: 15,
    caffeine: "100mg Caffeine",
    nicotine: "0mg Nicotine",
    price: 9.99,
    note: "Bright citrus. Clean finish.",
    description:
      "Sharp, fresh citrus with a clean 100mg caffeine kick. Zero nicotine, zero mixing — tuck one in on the way to the rack and stay locked in for the whole session.",
  },
  {
    id: "original-mint",
    line: "Original",
    flavor: "Mint",
    name: "REP Original Mint",
    callout: "Nicotine-Free",
    pouches: 15,
    caffeine: "100mg Caffeine",
    nicotine: "0mg Nicotine",
    price: 9.99,
    note: "Cold mint. Zero distraction.",
    description:
      "Ice-cold mint that keeps your head clear while 100mg of caffeine and the full focus stack go to work. Nicotine-free and built to disappear between sets.",
  },
  {
    id: "original-berry",
    line: "Original",
    flavor: "Berry",
    name: "REP Original Berry",
    callout: "Nicotine-Free",
    pouches: 15,
    caffeine: "100mg Caffeine",
    nicotine: "0mg Nicotine",
    price: 9.99,
    note: "Dark berry. Clean energy.",
    description:
      "Dark, smooth berry with none of the candy sweetness. The same clean 100mg caffeine formula, nicotine-free, flavored for people who train past the point of small talk.",
  },
  {
    id: "plus-citrus",
    line: "Plus",
    flavor: "Citrus",
    name: "REP Plus Citrus",
    callout: "3mg Nicotine",
    pouches: 15,
    caffeine: "100mg Caffeine",
    nicotine: "3mg Nicotine",
    price: 18.99,
    note: "Citrus with amplified focus.",
    description:
      "The full REP citrus formula amplified with 3mg of tobacco-free nicotine for adult nicotine users who want a sharper edge. Same clean finish, more intensity.",
    restricted: true,
  },
  {
    id: "plus-mint",
    line: "Plus",
    flavor: "Mint",
    name: "REP Plus Mint",
    callout: "3mg Nicotine",
    pouches: 15,
    caffeine: "100mg Caffeine",
    nicotine: "3mg Nicotine",
    price: 18.99,
    note: "Cold mint. Amplified focus.",
    description:
      "Cold mint meets 3mg of tobacco-free nicotine on top of the 100mg caffeine stack. For adult nicotine users chasing maximum lock-in on heavy days.",
    restricted: true,
  },
  {
    id: "plus-berry",
    line: "Plus",
    flavor: "Berry",
    name: "REP Plus Berry",
    callout: "3mg Nicotine",
    pouches: 15,
    caffeine: "100mg Caffeine",
    nicotine: "3mg Nicotine",
    price: 18.99,
    note: "Dark berry. Serious output.",
    description:
      "Dark berry with 3mg of tobacco-free nicotine layered over the full performance formula. Serious output for adult nicotine users, 21+ only.",
    restricted: true,
  },
];

export const featuredProducts = [
  products.find((p) => p.id === "original-citrus"),
  products.find((p) => p.id === "original-mint"),
  products.find((p) => p.id === "plus-citrus"),
  products.find((p) => p.id === "plus-berry"),
];

export function getProduct(id) {
  return products.find((product) => product.id === id);
}

export function getSiblingFlavors(product) {
  return products.filter((item) => item.line === product.line);
}

export function getLineCounterpart(product) {
  return products.find(
    (item) => item.line !== product.line && item.flavor === product.flavor,
  );
}

export function getRelatedProducts(product, count = 3) {
  return products.filter((item) => item.id !== product.id).slice(0, count);
}
