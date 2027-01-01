import * as React from "react";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "away" | "busy" | "offline";
  className?: string;
}

const sizeMap = {
  sm: "size-8 text-xs",
  md: "size-11 text-sm",
  lg: "size-14 text-base",
};

const statusMap = {
  online: "bg-[#5dffa0]",
  away: "bg-[#ffc14d]",
  busy: "bg-[#ff4d6d]",
  offline: "bg-[#aab3d1]",
};

export function Avatar({ src, alt = "Avatar", fallback = "AR", size = "md", status, className }: AvatarProps) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className={cn("relative inline-flex shrink-0", className)}>
      <div
        className={cn(
          "grid place-items-center overflow-hidden rounded-full border border-white/25 bg-[#141834] font-bold text-[#7df4ff]",
          sizeMap[size]
        )}
      >
        {src && !imgError ? (
          <img src={src} alt={alt} onError={() => setImgError(true)} className="size-full object-cover" />
        ) : (
          <span>{fallback}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            "absolute right-0 bottom-0 size-3 rounded-full ring-2 ring-[#0a0c1c]",
            statusMap[status]
          )}
        />
      )}
    </div>
  );
}
