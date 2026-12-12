"use client";

import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/panel/PanelUI";

const MAROON = "#7a1c2a";
const NAVY = "#14294f";
const GREY = "#94a3b8";
const SLICES = [MAROON, NAVY, GREY, "#c9a227"];

// Charts for the admin Charts page. Data comes from lib/reports.js.
export default function ChartsGroup({ data }) {
  const hasInquiries = data.inquiryStatus.some((item) => item.value > 0);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card title="Blogs and news published (last 12 months)" className="lg:col-span-2">
        <ChartBox>
          <BarChart data={data.monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="blog" name="Blogs" fill={MAROON} radius={[4, 4, 0, 0]} />
            <Bar dataKey="news" name="News" fill={NAVY} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartBox>
      </Card>

      <Card title="Inquiries by status">
        <Donut data={data.inquiryStatus} empty={!hasInquiries} />
      </Card>

      <Card title="Inquiries by type">
        <Donut data={data.inquiryType} empty={!hasInquiries} />
      </Card>

      <Card title="Products per category" className="lg:col-span-2">
        <ChartBox>
          <BarChart data={data.products} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" name="Products" fill={MAROON} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ChartBox>
      </Card>

      <Card title="Accounts by status">
        <Donut data={data.accounts} empty={data.accounts.length === 0} />
      </Card>
    </div>
  );
}

// Fixed height so the responsive chart has room to draw
function ChartBox({ children }) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer>
    </div>
  );
}

function Donut({ data, empty }) {
  if (empty) return <p className="py-10 text-center text-sm text-slate-500">No data yet.</p>;
  return (
    <ChartBox>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" label={false}>
          {data.map((item, index) => <Cell key={item.name} fill={SLICES[index % SLICES.length]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ChartBox>
  );
}
