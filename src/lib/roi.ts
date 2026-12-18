// Assumptions behind the savings calculator; change them here if the business has real figures.
export const ROI_LIMITS = { calls: { min: 10, max: 200, step: 5 }, value: { min: 500, max: 50000, step: 500 } } as const;
export const DAYS_PER_MONTH = 30;
export const CONVERSION_RATE = 0.2; // share of recovered calls that become paying customers
export const MINUTES_PER_CALL = 3;

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function calculateRoi(missedCallsPerDay: number, averageCustomerValue: number) {
  const calls = clamp(missedCallsPerDay, ROI_LIMITS.calls.min, ROI_LIMITS.calls.max);
  const value = clamp(averageCustomerValue, ROI_LIMITS.value.min, ROI_LIMITS.value.max);
  const callsPerMonth = calls * DAYS_PER_MONTH;
  return {
    callsPerMonth,
    monthlyRevenue: Math.round(callsPerMonth * CONVERSION_RATE * value),
    hoursSaved: Math.round((callsPerMonth * MINUTES_PER_CALL) / 60),
  };
}

export const formatInr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
