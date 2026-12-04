export function health() {
  return { status: "ok", service: "beacon-api" };
}

export function summarize(readings) {
  if (!Array.isArray(readings) || readings.length === 0) {
    throw new Error("no readings");
  }
  const values = readings.map((r) => r.value);
  return {
    count: values.length,
    min: Math.min(...values),
    max: Math.max(...values),
    avg: values.reduce((a, b) => a + b, 0) / values.length,
  };
}
