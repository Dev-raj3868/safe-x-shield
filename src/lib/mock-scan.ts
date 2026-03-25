import type { ScanResultData } from "@/components/ScanResult";

const mockResults: ScanResultData[] = [
  {
    riskLevel: "danger",
    confidence: 94,
    scamType: "Phishing Attempt",
    reasons: [
      "Message creates false urgency with threats of account suspension",
      "Contains a disguised URL that doesn't match the claimed sender",
      "Requests sensitive personal information via an insecure form",
    ],
    actions: [
      "Do not click any links in this message",
      "Report this message as phishing to your email provider",
      "If you shared any info, change your passwords immediately",
    ],
  },
  {
    riskLevel: "warning",
    confidence: 67,
    scamType: "Suspicious Offer",
    reasons: [
      "Offer seems too good to be true with unrealistic discounts",
      "Sender domain was registered very recently",
      "No verifiable business information provided",
    ],
    actions: [
      "Verify the sender through official channels before responding",
      "Do not share payment information",
      "Search for reviews of this company online",
    ],
  },
  {
    riskLevel: "safe",
    confidence: 92,
    scamType: "Legitimate Communication",
    reasons: [
      "Sender domain matches known legitimate organization",
      "No suspicious links or attachments detected",
      "Content is consistent with normal business communication",
    ],
    actions: [
      "This message appears safe to interact with",
      "Always remain cautious with any unexpected requests",
    ],
  },
];

export function mockScan(): Promise<ScanResultData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockResults[Math.floor(Math.random() * mockResults.length)]);
    }, 1500);
  });
}
