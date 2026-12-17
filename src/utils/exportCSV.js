export const exportCSV = (records) => {
  const headers = [
    "Student ID",
    "Student Name",
    "Subject",
    "Date",
    "Status",
  ];

  const rows = records.map((record) => [
    record.studentId,
    record.studentName || "",
    record.subject,
    record.date,
    record.status,
  ]);

  const csvContent = [
    headers,
    ...rows,
  ]
    .map((row) =>
      row
        .map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        )
        .join(",")
    )
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = "attendance-report.csv";

  link.click();

  URL.revokeObjectURL(link.href);
};