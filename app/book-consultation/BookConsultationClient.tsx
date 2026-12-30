"use client";

import { useSearchParams } from "next/navigation";
import InquiryForm from "@/components/InquiryForm";

export default function BookConsultationClient() {
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic") ?? "";

  return (
    <InquiryForm
      mode="consultation"
      defaultTopic={topic}
      submitLabel="Request demo consultation"
    />
  );
}
