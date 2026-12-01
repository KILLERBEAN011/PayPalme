export default function ProfileAvatar({
  name,
  profileImage,
  className,
}: {
  name: string;
  profileImage: string | null;
  className: string;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy font-bold text-white ${className}`}
    >
      {profileImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={profileImage}
          alt={`${name}'s profile`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        name.trim().charAt(0).toUpperCase()
      )}
    </span>
  );
}
