export default function Split({ text, className = "", as: Tag = "div", delay = 0 }: { text: string; className?: string; as?: any; delay?: number }) {
  return (
    <Tag className={className} data-split data-delay={delay} aria-label={text}>
      {text.split("\n").map((line, li, arr) => (
        <span key={li} aria-hidden>
          {line.split(" ").map((w, i) => (<span key={i}><span className="w"><span className="wi">{w}</span></span>{" "}</span>))}
          {li < arr.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  );
}
