import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function AttendanceChart({ summary }) {
  const data = [
    { name: "Present", value: summary.present },
    { name: "Absent", value: summary.absent },
    { name: "Internship Placed", value: summary.placed },
    { name: "Official Engagement", value: summary.engagement },
  ];

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >
            {data.map((entry) => (
              <Cell key={entry.name} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AttendanceChart;