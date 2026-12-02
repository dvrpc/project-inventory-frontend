import { X } from 'lucide-react';
interface Props {
  onClick: () => void;
}

export default function RemoveSelectionPopup(props: Props) {
  const { onClick } = props;

  return (
    <button
      onClick={onClick}
      className="absolute top-2.5 left-[calc(50%-246px)] z-10 bg-surface rounded h-9 shadow-lg px-4 py-2 flex items-center justify-center gap-2 hover:bg-surface-muted"
    >
      <X />
      <span> Remove Selection </span>
    </button>
  );
}
