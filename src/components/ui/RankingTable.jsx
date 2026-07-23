// src/components/ui/RankingTable.jsx

import rankingData from "../../data/rankingData";

function RankingTable() {
  return (
    <div className="w-full max-w-[1064px] overflow-x-auto hide-scrollbar rounded-[12px] border border-white/20 bg-white/10 shadow-[0_4px_20px_rgba(10,13,18,0.06)]">
      
      <table className="w-full border-collapse">

        {/* Table Header */}

        <thead>

          <tr className="bg-white/10 border-b border-white/20">

            <th className="w-[95px] h-[44px] px-3 text-left metropolis font-medium text-[14px] text-white">
              Rank
            </th>

            <th className="w-[214px] h-[44px] px-3 text-left metropolis font-medium text-[14px] text-white">
              Trader Alias
            </th>

            <th className="px-3 h-[44px] text-left metropolis font-medium text-[14px] text-white">
              ROI (%)
            </th>

            <th className="px-3 h-[44px] text-left metropolis font-medium text-[14px] text-white">
              Profit (USDT)
            </th>

            <th className="px-3 h-[44px] text-left metropolis font-medium text-[14px] text-white">
              Volume (USDT)
            </th>

            <th className="px-3 h-[44px] text-left metropolis font-medium text-[14px] text-white">
              Country
            </th>

            <th className="px-3 h-[44px] text-left metropolis font-medium text-[14px] text-white">
              Time Period
            </th>

          </tr>

        </thead>

        {/* Table Body */}

        <tbody>
          {rankingData.map((trader) => (
            <tr
              key={trader.id}
              className="border-b border-white/10"
            >
              
              <td className="h-[72px] px-3 text-[#C7C7C7]">
                {trader.rank}
              </td>

              <td className="h-[72px] px-3">
                <div className="flex items-center gap-3">
                  <img
                    src={trader.avatar}
                    alt={trader.alias}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  
                  <span className="text-white">
                    {trader.alias}
                  </span>
                </div>
              </td>
              
              <td className="h-[72px] px-3 text-white">
                {trader.roi}
              </td>

              <td className="h-[72px] px-3 text-[#22C55E] font-medium">
                {trader.profit}
              </td>

              <td className="h-[72px] px-3 text-white">
                {trader.volume}
              </td>

              <td className="h-[72px] px-3 text-white">
                {trader.country}
              </td>

              <td className="h-[72px] px-3 text-white">
                {trader.timePeriods}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RankingTable;