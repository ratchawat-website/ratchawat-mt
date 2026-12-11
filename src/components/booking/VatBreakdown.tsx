import { computeVat, formatThbAmount, VAT_RATE_PERCENT } from "@/lib/booking/vat";

interface VatBreakdownProps {
  /** NET amount in THB (catalog price, excl. VAT). */
  netAmount: number;
  /** "Total" label: the review card says what will be charged. */
  totalLabel?: string;
  className?: string;
}

/**
 * Subtotal / VAT / Total rows. Uses computeVat so the figure shown before
 * payment is exactly what Stripe charges (same TaxRate, same satang math).
 */
export default function VatBreakdown({
  netAmount,
  totalLabel = "Total",
  className = "",
}: VatBreakdownProps) {
  const { net, vat, gross } = computeVat(netAmount);
  return (
    <div className={`space-y-1.5 text-sm ${className}`}>
      <div className="flex justify-between gap-4">
        <span className="text-on-surface-variant">Subtotal</span>
        <span className="text-on-surface font-medium text-right">
          {formatThbAmount(net)} THB
        </span>
      </div>
      <div className="flex justify-between gap-4">
        <span className="text-on-surface-variant">VAT {VAT_RATE_PERCENT}%</span>
        <span className="text-on-surface font-medium text-right">
          {formatThbAmount(vat)} THB
        </span>
      </div>
      <div className="flex justify-between items-baseline gap-4 pt-2 border-t-2 border-outline-variant">
        <span className="text-on-surface font-semibold">{totalLabel}</span>
        <span className="font-serif text-xl font-bold text-primary text-right">
          {formatThbAmount(gross)} THB
        </span>
      </div>
    </div>
  );
}
