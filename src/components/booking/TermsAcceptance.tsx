"use client";

import Link from "next/link";

export const TERMS_CHECKBOX_ID = "terms-accepted";
const ERROR_ID = "terms-accepted-error";

interface TermsAcceptanceProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** True after the user tried to pay without ticking the box. */
  showError: boolean;
  className?: string;
}

/**
 * Mandatory T&C checkbox shown right before every pay button. Ticking it is
 * the customer's documented acceptance (T&C §8) and the evidence Stripe asks
 * for in a dispute, so the server also refuses requests without it.
 */
export default function TermsAcceptance({
  checked,
  onChange,
  showError,
  className = "",
}: TermsAcceptanceProps) {
  const invalid = showError && !checked;
  return (
    <div className={className} data-field="terms_accepted">
      <label
        htmlFor={TERMS_CHECKBOX_ID}
        className={`flex items-start gap-3 p-4 rounded-[var(--radius-card)] border-2 cursor-pointer transition-colors ${
          invalid
            ? "border-primary bg-primary/5"
            : checked
              ? "border-primary/60 bg-primary/5"
              : "border-outline-variant hover:border-outline"
        }`}
      >
        <input
          id={TERMS_CHECKBOX_ID}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          // aria-required, not native `required`: the native flag marks the
          // box invalid before any interaction and, in the DTV <form>,
          // would show the browser bubble instead of our message.
          aria-required="true"
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? ERROR_ID : undefined}
          className="mt-0.5 w-5 h-5 shrink-0 accent-primary cursor-pointer"
        />
        <span className="text-on-surface text-sm leading-relaxed">
          I have read and accept the{" "}
          <Link
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold underline underline-offset-2 hover:text-primary-dim"
          >
            Terms &amp; Conditions
            <span className="sr-only"> (opens in a new tab)</span>
          </Link>
        </span>
      </label>
      {invalid && (
        <p
          id={ERROR_ID}
          role="alert"
          className="text-primary text-sm font-medium mt-2"
        >
          Please accept the Terms &amp; Conditions to continue to payment.
        </p>
      )}
    </div>
  );
}

/** Moves keyboard and screen-reader focus to the checkbox after a blocked pay. */
export function focusTermsCheckbox(): void {
  const el = document.getElementById(TERMS_CHECKBOX_ID);
  el?.scrollIntoView({ behavior: "smooth", block: "center" });
  el?.focus({ preventScroll: true });
}
