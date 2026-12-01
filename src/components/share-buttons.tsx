export function ShareButtons({ title, url }: { title: string; url: string }) {
  const text = encodeURIComponent(title);
  const shareUrl = encodeURIComponent(url);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${shareUrl}` },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${text}&url=${shareUrl}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}` },
  ];
  return (
    <div className="share-row">
      <span>Share</span>
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${link.label}`}>
          {link.label}
        </a>
      ))}
    </div>
  );
}
