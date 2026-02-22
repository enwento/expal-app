import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const generateSampleData = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  let savings = 5000;
  return months.map((month) => {
    savings += Math.floor(Math.random() * 3000) - 500;
    return { month, savings: Math.max(savings, 0) };
  });
};

const data = generateSampleData();

export default function SavingsLineChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
        <Line type="monotone" dataKey="savings" stroke="#10b981" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
