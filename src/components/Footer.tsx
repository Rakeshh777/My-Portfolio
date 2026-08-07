export default function Footer() {
  const socialLinks = [
    { label: 'Github', href: 'https://github.com/Rakeshh777' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rakesh-bhambhani/' },
  ];

  return (
    <footer className="w-full py-6 px-6 md:px-16 border-t border-white/5 bg-black/40 backdrop-blur-md relative z-20">
      <div className="max-w-[1280px] mx-auto flex justify-end">
        {/* Social Nodes */}
        <div className="flex flex-wrap gap-6 md:gap-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-on-surface-variant hover:text-white text-sm font-medium transition-colors duration-300 hover:scale-105 active:scale-95"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
