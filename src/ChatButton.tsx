import { useEffect, useRef, useState } from 'react';

export type ChatLinks = { gemini?: string; other?: string };

/* Đổi thành tên web chat thứ hai của bạn */
const OTHER_NAME = 'Nền tảng khác';
const GEMINI_NAME = 'Gemini';

type Props = {
  name: string;
  links?: ChatLinks;
  /** 'up' = hộp chọn mở lên trên (hợp khi nút nằm cuối modal); 'down' = mở xuống dưới */
  placement?: 'up' | 'down';
};

export default function ChatButton({ name, links, placement = 'up' }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const options = [
    links?.gemini && { label: `Chat bằng ${GEMINI_NAME}`, sub: 'Mở trên Google AI', url: links.gemini },
    links?.other && { label: `Chat bằng ${OTHER_NAME}`, sub: 'Mở ở web chat khác', url: links.other },
  ].filter(Boolean) as { label: string; sub: string; url: string }[];

  if (options.length === 0) return null; // nhân vật chưa có link thì ẩn nút

  const openUrl = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  return (
    <div ref={box} className="relative w-full">
      <button
        onClick={() => (options.length === 1 ? openUrl(options[0].url) : setOpen(!open))}
        aria-haspopup={options.length > 1 ? 'menu' : undefined}
        aria-expanded={options.length > 1 ? open : undefined}
        className="w-full rounded-full border border-white/40 px-6 py-3 font-medium hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Trò chuyện cùng {name} →
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute left-0 right-0 z-10 overflow-hidden rounded-2xl border border-white/20 bg-[#0b3a47] shadow-xl ${
            placement === 'up' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          {options.map((o) => (
            <button
              key={o.url}
              role="menuitem"
              onClick={() => openUrl(o.url)}
              className="block w-full px-5 py-3 text-left hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
            >
              <span className="block font-medium">{o.label}</span>
              <span className="block text-sm opacity-70">{o.sub}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
