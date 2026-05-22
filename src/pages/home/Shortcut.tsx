interface Props {
  keys: string[];
  text: string;
}

export function Shortcut({ keys, text }: Props) {
  return (
    <li className="flex items-center justify-between">
      <span className="text-soft">{text}</span>
      <div className="flex gap-1.5">
        {keys.map((k) => (
          <kbd
            key={k}
            className="px-2 py-1 text-[11px] font-mono rounded-md bg-soft border border-app text-app font-semibold"
          >
            {k}
          </kbd>
        ))}
      </div>
    </li>
  );
}
