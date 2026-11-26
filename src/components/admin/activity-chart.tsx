"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ChevronDown, Loader2 } from "lucide-react";
import { useGetAppointmentMonthlyOverviewQuery } from "@/redux/features/appointment/appointmentApi";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const chartConfig = {
  appointments: {
    label: "appointments",
    color: "#f97316", // orange-500
  },
} satisfies ChartConfig;

export default function ActivityChart() {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);

  const availableYears = useMemo(() => {
    return [
      currentYear - 2,
      currentYear - 1,
      currentYear,
      currentYear + 1,
      currentYear + 2,
    ];
  }, [currentYear]);

  const { data, isLoading, isFetching } = useGetAppointmentMonthlyOverviewQuery({
    year: selectedYear,
  });

  const chartData = useMemo(() => {
    if (data?.data?.monthlyData && data.data.monthlyData.length > 0) {
      return data.data.monthlyData.map((item) => ({
        month: item.month,
        appointments: item.appointments || 0,
        pending: item.pending || 0,
        confirmed: item.confirmed || 0,
        completed: item.completed || 0,
        cancelled: item.cancelled || 0,
      }));
    }
    return MONTH_NAMES.map((m) => ({
      month: m,
      appointments: 0,
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    }));
  }, [data]);

  const totalAppointments = data?.data?.totalAppointments ?? 0;

  return (
    <Card className="rounded-2xl border-none shadow-sm h-full bg-white">
      <CardHeader className="pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <CardTitle className="text-lg font-bold text-slate-900 tracking-tight">
            Monthly Activity Overview
          </CardTitle>
          <CardDescription className="text-slate-500 font-medium text-xs mt-0.5">
            Overview of patient appointments across 12 months for {selectedYear}.
          </CardDescription>
        </div>

        {/* Year Selector & Summary Badge */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-xl bg-orange-50 text-orange-700 border border-orange-200/60 shadow-2xs">
            Total: <strong>{totalAppointments}</strong>
          </span>

          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              disabled={isLoading || isFetching}
              className="text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-800 hover:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 cursor-pointer pr-7 appearance-none shadow-2xs transition-colors"
              title="Select Year for Monthly Overview"
            >
              {availableYears.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {isFetching && (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-orange-500 shrink-0" />
          )}
        </div>
      </CardHeader>

      <CardContent>
        <div className="h-[260px] w-full">
          <ChartContainer config={chartConfig} className="h-full w-full">
            <BarChart
              accessibilityLayer
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke="#f1f5f9"
              />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                fontSize={12}
                tick={{ fill: "#64748b" }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                fontSize={12}
                tick={{ fill: "#64748b" }}
                allowDecimals={false}
              />
              <ChartTooltip
                cursor={{ fill: "rgba(249, 115, 22, 0.05)" }}
                content={<ChartTooltipContent indicator="dashed" />}
              />
              <Legend
                iconType="square"
                wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }}
              />
              <Bar
                dataKey="appointments"
                fill="var(--color-appointments)"
                radius={[3, 3, 0, 0]}
                barSize={12}
              />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
