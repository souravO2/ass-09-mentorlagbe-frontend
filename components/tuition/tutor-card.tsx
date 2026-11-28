import Image from "next/image"

export default function TutorCard({
  name,
  img,
  postedOn,
}: {
  name: string
  img?: string | null
  postedOn: string
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <div className="flex items-center gap-4 rounded-2xl border-2 border-ink bg-lilac p-5 text-accent-fg shadow-hard">
      {img ? (
        <Image
          src={img}
          alt={name}
          width={56}
          height={56}
          className="size-14 shrink-0 rounded-full border-2 border-ink object-cover"
        />
      ) : (
        <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-ink bg-surface font-heading text-xl font-black text-ink">
          {initials}
        </span>
      )}

      <div className="min-w-0">
        <p className="text-xs font-bold tracking-wide uppercase">Your tutor</p>

        <h3 className="truncate font-heading text-xl font-black">{name}</h3>

        <p className="text-sm font-medium">Posted on {postedOn}</p>
      </div>
    </div>
  )
}
