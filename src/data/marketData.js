// src/ data/ marketData.js

import gold from "../assets/images/market/gold.png";
import silver from "../assets/images/market/silver.png";
import bitcoin from "../assets/images/market/bitcoin.png";

import graph from "../assets/images/market/graph.png";

const marketData = [
  {
    id: 1,
    image: gold,
    pair: "XAU/USD",
    tag: "Gold",
    price: "$56,623.54",
    change: "1.41%",
    graph,
  },

  {
    id: 2,
    image: silver,
    pair: "XAG/USD",
    tag: "Silver",
    price: "$4,267.90",
    change: "2.22%",
    graph,
  },

  {
    id: 3,
    image: silver,
    pair: "XPT/USD",
    tag: "Platinum",
    price: "$587.74",
    change: "0.82%",
    graph,
  },

  {
    id: 4,
    image: bitcoin,
    pair: "USDT",
    tag: "Tether",
    price: "$0.9998",
    change: "0,03%",
    graph,
  },
];

export default marketData;