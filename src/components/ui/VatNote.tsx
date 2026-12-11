import { VAT_PRICE_NOTE } from "@/lib/booking/vat";

interface VatNoteProps {
  className?: string;
}

/**
 * The one VAT disclaimer per price-list page (T&C §1). Catalog prices stay
 * NET everywhere; this note is what makes the checkout total unsurprising.
 */
export default function VatNote({ className = "" }: VatNoteProps) {
  return (
    <p
      className={`inline-block text-xs sm:text-sm font-semibold text-on-surface bg-primary/10 border-2 border-primary/30 rounded-full px-3 py-1 ${className}`}
    >
      {VAT_PRICE_NOTE}
    </p>
  );
}
