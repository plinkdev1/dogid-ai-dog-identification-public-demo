// Optional on-device pre-screen. It's disabled in this demo (the scan always
// proceeds straight to the sample result), so this is a no-op kept only so the
// import in ScanPage resolves.
export type PreDecision = "dog" | "notDog" | "unsure";

export async function preCheckDog(_file: Blob, _minConfidence: number): Promise<PreDecision> {
  return "unsure";
}
