export function BackgroundBlobs() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute -left-[10%] top-[8%] h-24 w-[55%] rotate-[-8deg] rounded-full bg-[#B8C9E8]/50 blur-3xl dark:bg-[#4A5F8A]/30" />
      <div className="absolute left-[5%] top-[32%] h-20 w-[48%] rotate-[4deg] rounded-full bg-[#C5D4ED]/45 blur-3xl dark:bg-[#3D5278]/25" />
      <div className="absolute -right-[5%] top-[18%] h-28 w-[50%] rotate-[6deg] rounded-full bg-[#A8BDE0]/40 blur-3xl dark:bg-[#3A4F72]/28" />
      <div className="absolute left-[15%] top-[55%] h-24 w-[42%] rotate-[-5deg] rounded-full bg-[#D0DBEF]/50 blur-3xl dark:bg-[#354A6E]/22" />
      <div className="absolute right-[10%] top-[48%] h-20 w-[38%] rotate-[10deg] rounded-full bg-[#B5C8E6]/35 blur-3xl dark:bg-[#2E4060]/20" />
    </div>
  );
}
