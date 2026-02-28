import { type FC } from "react";

interface ChannelIconGridProps {
  channels: { icon: FC<{ className?: string }>; name: string; color: string }[];
  className?: string;
}

export function ChannelIconGrid({ channels, className = "" }: ChannelIconGridProps) {
  return (
    <div className={`flex items-center justify-center flex-wrap gap-5 sm:gap-8 ${className}`}>
      {channels.map((channel) => {
        const ChannelIcon = channel.icon;
        return (
          <div
            key={channel.name}
            className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white ring-1 ring-black/5 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            title={channel.name}
          >
            <ChannelIcon className="w-9 h-9 sm:w-10 sm:h-10" />
          </div>
        );
      })}
    </div>
  );
}
