"use client";

import GlassCard from "@/components/ui/GlassCard";
import VatBreakdown from "@/components/booking/VatBreakdown";

interface ReviewRow {
  label: string;
  value: string;
}

interface Props {
  rows: ReviewRow[];
  /** NET amount (catalog price, excl. VAT); VAT is added on display. */
  totalAmount: number;
  note?: string;
}

export default function BookingReview({ rows, totalAmount, note }: Props) {
  return (
    <GlassCard hover={false}>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-3">
        Booking Summary
      </h3>
      <div className="space-y-2 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <span className="text-on-surface-variant">{row.label}</span>
            <span className="text-on-surface font-medium text-right">
              {row.value}
            </span>
          </div>
        ))}
      </div>
      <VatBreakdown
        netAmount={totalAmount}
        totalLabel="Total to pay"
        className="mt-3 pt-3 border-t-2 border-outline-variant"
      />
      {note && (
        <p className="text-on-surface-variant text-xs mt-4 leading-relaxed">
          {note}
        </p>
      )}
    </GlassCard>
  );
}
