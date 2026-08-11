export interface UsState {
  code: string;
  name: string;
  /** Simplified flat effective withholding rate used to *estimate* state income
   * tax on the generated stub. Not authoritative — real state withholding
   * uses bracketed/allowance-based tables. Good enough for a realistic-looking
   * internal stub. */
  rate: number;
}

export const US_STATES: UsState[] = [
  { code: "AL", name: "Alabama", rate: 0.04 },
  { code: "AK", name: "Alaska", rate: 0 },
  { code: "AZ", name: "Arizona", rate: 0.025 },
  { code: "AR", name: "Arkansas", rate: 0.039 },
  { code: "CA", name: "California", rate: 0.06 },
  { code: "CO", name: "Colorado", rate: 0.044 },
  { code: "CT", name: "Connecticut", rate: 0.05 },
  { code: "DE", name: "Delaware", rate: 0.05 },
  { code: "DC", name: "District of Columbia", rate: 0.06 },
  { code: "FL", name: "Florida", rate: 0 },
  { code: "GA", name: "Georgia", rate: 0.0539 },
  { code: "HI", name: "Hawaii", rate: 0.06 },
  { code: "ID", name: "Idaho", rate: 0.058 },
  { code: "IL", name: "Illinois", rate: 0.0495 },
  { code: "IN", name: "Indiana", rate: 0.0305 },
  { code: "IA", name: "Iowa", rate: 0.038 },
  { code: "KS", name: "Kansas", rate: 0.0465 },
  { code: "KY", name: "Kentucky", rate: 0.04 },
  { code: "LA", name: "Louisiana", rate: 0.03 },
  { code: "ME", name: "Maine", rate: 0.058 },
  { code: "MD", name: "Maryland", rate: 0.0475 },
  { code: "MA", name: "Massachusetts", rate: 0.05 },
  { code: "MI", name: "Michigan", rate: 0.0425 },
  { code: "MN", name: "Minnesota", rate: 0.0585 },
  { code: "MS", name: "Mississippi", rate: 0.044 },
  { code: "MO", name: "Missouri", rate: 0.048 },
  { code: "MT", name: "Montana", rate: 0.059 },
  { code: "NE", name: "Nebraska", rate: 0.0464 },
  { code: "NV", name: "Nevada", rate: 0 },
  { code: "NH", name: "New Hampshire", rate: 0 },
  { code: "NJ", name: "New Jersey", rate: 0.0525 },
  { code: "NM", name: "New Mexico", rate: 0.049 },
  { code: "NY", name: "New York", rate: 0.0585 },
  { code: "NC", name: "North Carolina", rate: 0.045 },
  { code: "ND", name: "North Dakota", rate: 0.0195 },
  { code: "OH", name: "Ohio", rate: 0.0344 },
  { code: "OK", name: "Oklahoma", rate: 0.0475 },
  { code: "OR", name: "Oregon", rate: 0.0875 },
  { code: "PA", name: "Pennsylvania", rate: 0.0307 },
  { code: "RI", name: "Rhode Island", rate: 0.0475 },
  { code: "SC", name: "South Carolina", rate: 0.062 },
  { code: "SD", name: "South Dakota", rate: 0 },
  { code: "TN", name: "Tennessee", rate: 0 },
  { code: "TX", name: "Texas", rate: 0 },
  { code: "UT", name: "Utah", rate: 0.0455 },
  { code: "VT", name: "Vermont", rate: 0.0575 },
  { code: "VA", name: "Virginia", rate: 0.0575 },
  { code: "WA", name: "Washington", rate: 0 },
  { code: "WV", name: "West Virginia", rate: 0.049 },
  { code: "WI", name: "Wisconsin", rate: 0.053 },
  { code: "WY", name: "Wyoming", rate: 0 },
];

export function stateLabel(code: string): string {
  return US_STATES.find((s) => s.code === code)?.name ?? code;
}

export function stateRate(code: string): number {
  return US_STATES.find((s) => s.code === code)?.rate ?? 0.04;
}
