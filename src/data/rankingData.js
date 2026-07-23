// src/ data/ rankingData.js

import trader1 from "../assets/images/traders/trader1.png";
import trader2 from "../assets/images/traders/trader2.png";
import trader3 from "../assets/images/traders/trader3.png";
import trader4 from "../assets/images/traders/trader4.png";
import trader5 from "../assets/images/traders/trader5.png";

const rankingData = [
  {
    id: 1,
    rank: 1,
    avatar: trader1,
    alias: "CryptoLion",
    roi: "+23.7%",
    profit: "$4,740",
    volume: "$20,000",
    country: "us USA",
    timePeriods: "Weekly",
  },

  {
    id: 2,
    rank: 2,
    avatar: trader2,
    alias: "SatoshiStar",
    roi: "+19.4%",
    profit: "$3,880",
    volume: "$18,000",
    country: "🇬🇧 UK",
    timePeriods: "Weekly",
  },

  {
    id: 3,
    rank: 3,
    avatar: trader3,
    alias: "EagleTradeX",
    roi: "+17.2%",
    profit: "$3,440",
    volume: "$17,300",
    country: "🇯🇵 Japan",
    timePeriods: "Weekly",
  },

  {
    id: 4,
    rank: 4,
    avatar: trader4,
    alias: "AltcoinWhale",
    roi: "+14.1%",
    profit: "$2,820",
    volume: "$15,600",
    country: "🇦🇪 UAE",
    timePeriods: "Weekly",
  },

  {
    id: 5,
    rank: 5,
    avatar: trader5,
    alias: "BitHawk_92 ",
    roi: "+11.9%",
    profit: "$2,380",
    volume: "$13,800",
    country: "🇨🇦 Canada",
    timePeriods: "Weekly",
  },
];

export default rankingData;