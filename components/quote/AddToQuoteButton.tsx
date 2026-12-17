"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { quoteActions, selectQuoteItems, type QuoteItem } from "@/lib/store/slices/quoteSlice";
import { trackConversion } from "@/lib/analytics";
import Icon from "@/components/ui/Icon";

type Props = {
  item: QuoteItem;
  labels: { add: string; added: string; remove: string };
  className?: string;
};

/** Primary pill: adds a style to the quote list; once added it flips to a soft-gray "added" pill that removes it again. */
export default function AddToQuoteButton({ item, labels, className = "" }: Props) {
  const dispatch = useAppDispatch();
  const inList = useAppSelector(selectQuoteItems).some((i) => i.slug === item.slug);

  const toggle = () => {
    if (inList) {
      dispatch(quoteActions.removeItem(item.slug));
    } else {
      dispatch(quoteActions.addItem(item));
      trackConversion("quote_add", item.code);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={inList}
      title={inList ? labels.remove : undefined}
      className={`press inline-flex h-15 items-center justify-center gap-2 rounded-full px-8 text-base font-medium ${
        inList ? "bg-stone text-ink hover:bg-line" : "bg-ink text-white hover:bg-charcoal"
      } ${className}`}
    >
      <Icon name={inList ? "check" : "plus"} className="h-5 w-5" />
      {inList ? labels.added : labels.add}
    </button>
  );
}
