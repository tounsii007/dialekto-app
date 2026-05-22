interface Props {
  icon: string;
  title: string;
  text: string;
}

export function Feature({ icon, title, text }: Props) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-9 h-9 rounded-xl bg-soft border border-app grid place-items-center text-base shrink-0">
        {icon}
      </span>
      <div>
        <div className="font-semibold text-sm text-app">{title}</div>
        <div className="text-xs text-soft mt-0.5 leading-relaxed">{text}</div>
      </div>
    </li>
  );
}
