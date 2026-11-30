import { Info } from 'lucide-react';

interface DemoNoticeProps {
  message: string;
}

export function DemoNotice({ message }: DemoNoticeProps) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-xs leading-relaxed text-stone-700"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
