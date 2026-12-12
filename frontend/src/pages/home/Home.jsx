
import React, { useMemo } from "react";
import { useTheme } from "@mui/material/styles";
import { patientData } from "../../data/PatientData";
import HomePatientsTable from "./components/HomePatientTable";

const ChartCard = ({ title, children }) => {
  const theme = useTheme();

  return (
    <div
      className="rounded-lg border shadow-sm min-w-0"
      style={{
        backgroundColor: theme.palette.background.paper,
        borderColor: theme.palette.divider,
        padding: "14px",
        width: "100%",
        minHeight: "250px",
        boxSizing: "border-box",
      }}
    >
      <h3
        className="text-sm font-semibold mb-3"
        style={{ color: theme.palette.text.primary }}
      >
        {title}
      </h3>

      {children}
    </div>
  );
};

// Pie Chart
const PieChart = ({ data, theme }) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);

  const colors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.warning.main,
    theme.palette.success.main,
    theme.palette.info.main,
    theme.palette.error.main,
  ];

  const radius = 65;
  const center = 80;

  let accumulatedAngle = -90;

  const getSlicePath = (startAngle, endAngle) => {
    const startRadians = (startAngle * Math.PI) / 180;
    const endRadians = (endAngle * Math.PI) / 180;

    const x1 = center + radius * Math.cos(startRadians);
    const y1 = center + radius * Math.sin(startRadians);

    const x2 = center + radius * Math.cos(endRadians);
    const y2 = center + radius * Math.sin(endRadians);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return `
      M ${center} ${center}
      L ${x1} ${y1}
      A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}
      Z
    `;
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
      }}
    >
      <svg
        viewBox="0 0 160 160"
        role="img"
        aria-label="Pie chart"
        style={{
          width: "145px",
          height: "145px",
          display: "block",
          flexShrink: 0,
        }}
      >
        {total > 0 &&
          data.map((item, index) => {
            const sliceAngle = (item.count / total) * 360;
            const startAngle = accumulatedAngle;
            const endAngle = accumulatedAngle + sliceAngle;

            accumulatedAngle = endAngle;

            return (
              <path
                key={item.label}
                d={
                  sliceAngle >= 360
                    ? `M ${center} ${center} m -${radius} 0 a ${radius} ${radius} 0 1 0 ${radius * 2} 0 a ${radius} ${radius} 0 1 0 -${radius * 2} 0`
                    : getSlicePath(startAngle, endAngle)
                }
                fill={colors[index % colors.length]}
              >
                <title>
                  {item.label}: {item.count} (
                  {((item.count / total) * 100).toFixed(1)}%)
                </title>
              </path>
            );
          })}

        {total === 0 && (
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill={theme.palette.action.disabledBackground}
          />
        )}
      </svg>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 12px",
          maxWidth: "100%",
        }}
      >
        {data.map((item, index) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "10px",
              color: theme.palette.text.secondary,
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: colors[index % colors.length],
                flexShrink: 0,
              }}
            />

            {item.label}: {item.count}
          </div>
        ))}
      </div>
    </div>
  );
};

// Bar Chart
const BarChart = ({ data, theme }) => {
  const maxValue = Math.max(...data.map((item) => item.count), 1);

  const chartHeight = 110;
  const baseline = 135;

  const availableWidth = 270;
  const gap = availableWidth / Math.max(data.length, 1);
  const barWidth = Math.min(30, gap * 0.55);

  return (
    <div style={{ width: "100%" }}>
      <svg
        viewBox="0 0 300 170"
        role="img"
        aria-label="Blood group distribution bar chart"
        style={{
          width: "100%",
          height: "170px",
          display: "block",
        }}
      >
        {[0, 1, 2, 3, 4].map((step) => {
          const y = 25 + step * 27.5;

          return (
            <line
              key={step}
              x1="15"
              y1={y}
              x2="295"
              y2={y}
              stroke={theme.palette.divider}
              strokeDasharray="3 4"
            />
          );
        })}

        {data.map((item, index) => {
          const barHeight = (item.count / maxValue) * chartHeight;
          const x = 15 + index * gap + (gap - barWidth) / 2;
          const y = baseline - barHeight;

          return (
            <g key={item.label}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="4"
                fill={theme.palette.primary.main}
              />

              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                fontSize="9"
                fill={theme.palette.text.primary}
              >
                {item.count}
              </text>

              <text
                x={x + barWidth / 2}
                y="153"
                textAnchor="middle"
                fontSize="9"
                fill={theme.palette.text.secondary}
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const Home = () => {
  const theme = useTheme();

  const chartData = useMemo(() => {
    const ageGroups = [
      { label: "0-10", min: 0, max: 10, count: 0 },
      { label: "11-20", min: 11, max: 20, count: 0 },
      { label: "21-30", min: 21, max: 30, count: 0 },
      { label: "31-40", min: 31, max: 40, count: 0 },
      { label: "41-50", min: 41, max: 50, count: 0 },
      { label: "51+", min: 51, max: Infinity, count: 0 },
    ];

    const bloodGroupCounts = {};
    const treatmentCounts = {};

    patientData.forEach((patient) => {
      // Age-wise distribution
      const age = Number(patient.age);

      if (Number.isFinite(age) && age >= 0) {
        const group = ageGroups.find(
          (item) => age >= item.min && age <= item.max
        );

        if (group) {
          group.count++;
        }
      }

      // Blood group distribution
      const bloodGroup =
        patient.bloodGroup?.trim() || "Not specified";

      bloodGroupCounts[bloodGroup] =
        (bloodGroupCounts[bloodGroup] || 0) + 1;

      // Treatment-wise distribution
      const treatment =
        patient.treatment?.trim() || "Not specified";

      treatmentCounts[treatment] =
        (treatmentCounts[treatment] || 0) + 1;
    });

    return {
      ageData: ageGroups
        .filter((item) => item.count > 0)
        .map(({ label, count }) => ({ label, count })),

      bloodGroupData: Object.entries(bloodGroupCounts).map(
        ([label, count]) => ({ label, count })
      ),

      treatmentData: Object.entries(treatmentCounts).map(
        ([label, count]) => ({ label, count })
      ),
    };
  }, []);

  return (
    <div className="flex flex-col gap-[24px] p-[40px]">
      {/* Existing patient tables - unchanged */}
      <HomePatientsTable patients={patientData} />

      {/* Patient Analytics - Three charts in one horizontal row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "20px",
          width: "100%",
          alignItems: "start",
        }}
      >
        {/* Left: Age-wise Pie Chart */}
        <ChartCard title="Age-wise Patient Distribution">
          <PieChart
            data={chartData.ageData}
            theme={theme}
          />
        </ChartCard>

        {/* Center: Blood Group Bar Chart */}
        <ChartCard title="Blood Group Distribution">
          <BarChart
            data={chartData.bloodGroupData}
            theme={theme}
          />
        </ChartCard>

        {/* Right: Treatment-wise Pie Chart */}
        <ChartCard title="Treatment-wise Patient Distribution">
          <PieChart
            data={chartData.treatmentData}
            theme={theme}
          />
        </ChartCard>
      </div>
    </div>
  );
};

export default Home;
