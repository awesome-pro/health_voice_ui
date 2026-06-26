import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HealthVoice — Real-time Clinical Transcription",
  description:
    "HealthVoice voice-AI clinical scribe prototype — Phase 2: live, on-device speech transcription with nurse voice enrollment and Nurse / Patient speaker labels. Synthetic data only.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
