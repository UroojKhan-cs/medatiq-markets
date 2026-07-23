// src/components/ui/StatisticsChart.jsx

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import chartData from "../../data/chartData";

function StatisticsChart() {
  return (
    <div className="w-full rounded-[6px] lg:rounded-[12px] border border-[#D5D7DA] bg-white p-3 md:p-4 lg:p-6 shadow-[0_4px_12px_rgba(16,24,40,0.05)]">

      {/* Top */}

      <div className="flex flex-col gap-5">

        <div>

          <h4 className="metropolis font-medium text-[18px] text-[#101828]">
            Today's Trade Execution Summary
          </h4>

          <div className="flex flex-wrap items-center gap-3 mt-3">

            <h2 className="metropolis font-semibold text-[34px] leading-none text-[#101828]">
              12,546
            </h2>

            <span className="px-3 py-1 rounded-full bg-[#ECFDF3] text-[#027A48] text-[14px] font-medium">
              ↑ Up 12% from yesterday
            </span>

          </div>

        </div>

        {/* Stats */}

        <div className="grid grid-cols-3 lg:gap-5">

          <div>

            <div className="flex items-center gap-2">

              <span className="w-4 h-4 rounded bg-[#14A54A]" />

              <span className="text-[#667085] text-[14px]">
                Total trade volume
              </span>

            </div>

            <h3 className="mt-2 text-[18px] font-semibold">$7,546</h3>

          </div>

          <div>

            <div className="flex items-center gap-2">

              <span className="w-4 h-4 rounded bg-[#FFA630]" />

              <span className="text-[#667085] text-[10px] lg:text-[14px]">
                Deposit
              </span>

            </div>

            <h3 className="mt-2 text-[18px] font-semibold">$5,634</h3>

          </div>

          <div>

            <div className="flex items-center gap-2">

              <span className="w-4 h-4 rounded bg-[#3559D8]" />

              <span className="text-[#667085] text-[14px]">
                Withdraw
              </span>

            </div>

            <h3 className="mt-2 text-[12px] lg:text-[18px] font-semibold">$3,129</h3>

          </div>

        </div>

      </div>

      {/* Chart */}

      <div className="w-full h-[170px] sm:h-[190px] md:h-[250px] lg:h-[360px] mt-4 lg:mt-6">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={chartData}>

            <defs>

              <linearGradient id="trade" x1="0" y1="0" x2="0" y2="1">

                <stop offset="5%" stopColor="#14A54A" stopOpacity={0.15} />

                <stop offset="95%" stopColor="#14A54A" stopOpacity={0} />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="#EAECF0"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              tick={{
                fill: "#667085",
                fontSize: window.innerWidth < 768 ? 9 : 12,
              }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
              minTickGap={40}
            />

            <YAxis
              tickFormatter={(value) => `$${value}`}
              tick={{
                fill: "#667085",
                fontSize: window.innerWidth < 768 ? 9 : 12,
              }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="tradeVolume"
              fill="url(#trade)"
              stroke="none"
            />

            <Line
              type="monotone"
              dataKey="tradeVolume"
              stroke="#079455"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="deposit"
              stroke="#E89418"
              strokeWidth={3}
              dot={false}
            />

            <Line
              type="monotone"
              dataKey="withdraw"
              stroke="#444E92"
              strokeWidth={3}
              dot={false}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default StatisticsChart;
