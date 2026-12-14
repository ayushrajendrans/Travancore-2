export function Logo({ large = false }: { large?: boolean }) {
  const size = large
    ? "h-[72px] w-[218px] sm:h-20 sm:w-[240px] xl:h-[88px] xl:w-[264px]"
    : "h-[58px] w-[196px] sm:h-16 sm:w-[216px]";
  const src = `${import.meta.env.BASE_URL}travancore-logo.png`;

  return (
    <a href="#home" className={`block shrink-0 ${size}`} aria-label="Home">
      <img
        src={src}
        alt="Travancore UPVC and aluminium windows, doors, and frames"
        width={2170}
        height={725}
        className="h-full w-full object-contain object-left"
      />
    </a>
  );
}
