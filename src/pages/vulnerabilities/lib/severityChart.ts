export const SEVERITY_SERIES = [
    { key: "critical", name: "Critical", color: "#EF6461" },
    { key: "high", name: "High", color: "#F29E4C" },
    { key: "medium", name: "Medium", color: "#E9C46A" },
    { key: "low", name: "Low", color: "#7EABD4" },
] as const;

export const CHART_TOOLTIP_STYLE = {
    background: "#2a2a2a",
    border: "1px solid #3a3a44",
    borderRadius: 6,
};

export function formatChartDate(value: string) {
    const date = new Date(`${value}T00:00:00Z`);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
    });
}
