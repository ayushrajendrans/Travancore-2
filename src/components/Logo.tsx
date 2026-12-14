export function Logo({ compact = false }: { compact?: boolean }) {
  const size = compact ? "h-11 w-36" : "h-[58px] w-[196px] sm:h-16 sm:w-[216px]";
  const src = `${import.meta.env.BASE_URL}travancore-logo.png`;

  return (
    <a href="#home" className={`block shrink-0 ${size}`} aria-label="Home">
      <img
        src={src}
        alt="Travancore uPVC and aluminium windows, doors, and frames"
        width={2170}
        height={725}
        className="h-full w-full object-contain object-left"
      />
    </a>
  );
}
