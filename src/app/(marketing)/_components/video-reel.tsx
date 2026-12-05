"use client";

import {
  BatteryFull,
  Bookmark,
  ChevronLeft,
  Clapperboard,
  Heart,
  Home,
  MessageCircle,
  MoreHorizontal,
  Play,
  Search,
  Send,
  ShoppingBag,
  Signal,
  VolumeX,
  Wifi,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { siteConfig } from "@/lib/config/site";
import { formatCount } from "@/lib/utils";

const { instagram } = siteConfig;

export function VideoReel() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[280px]">
      <div className="relative rounded-[3.2rem] bg-gradient-to-br from-[#76767b] via-[#1b1b1d] to-[#3a3a3c] p-[10px] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
        <span className="absolute -left-[3px] top-[92px] h-8 w-[3px] rounded-l-full bg-[#2c2c2e]" />
        <span className="absolute -left-[3px] top-[134px] h-12 w-[3px] rounded-l-full bg-[#2c2c2e]" />
        <span className="absolute -left-[3px] top-[192px] h-12 w-[3px] rounded-l-full bg-[#2c2c2e]" />
        <span className="absolute -right-[3px] top-[148px] h-16 w-[3px] rounded-r-full bg-[#2c2c2e]" />

        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.65rem] bg-white text-[#111]">
          <div className="flex h-full flex-col">
            <div className="flex shrink-0 items-center justify-between px-4 pt-2 text-[10px] font-semibold">
              <span>09:41</span>
              <div className="flex items-center gap-1">
                <Signal className="size-3" aria-hidden="true" />
                <Wifi className="size-3" aria-hidden="true" />
                <BatteryFull className="size-4" aria-hidden="true" />
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between px-3 py-2">
              <ChevronLeft className="size-5" aria-hidden="true" />
              <span className="text-xs font-semibold">Post</span>
              <span className="size-5" />
            </div>

            <div className="flex shrink-0 items-center gap-2 px-3 pb-2">
              <span className="relative size-8 overflow-hidden rounded-full border border-gray-200">
                <Image
                  src="/kayu-story-logo.png"
                  alt=""
                  fill
                  sizes="32px"
                  className="object-contain p-0.5"
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1 text-[11px] font-semibold">
                  <span className="truncate">{instagram.handle}</span>
                  <span className="text-[#0095f6]">·</span>
                  <a
                    href={instagram.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0095f6]"
                  >
                    Follow
                  </a>
                </div>
                <div className="text-[10px] text-gray-500">Original audio</div>
              </div>
              <MoreHorizontal className="size-4" aria-hidden="true" />
            </div>

            <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-black">
              {playing ? (
                <video
                  src={instagram.video}
                  poster={instagram.image}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full bg-black object-cover"
                >
                  <track kind="captions" />
                </video>
              ) : (
                <>
                  <Image
                    src={instagram.image}
                    alt="Reel Spinning Box Kayu Story"
                    fill
                    sizes="280px"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black/10"
                    aria-label="Putar video reel Spinning Box"
                  >
                    <span className="flex size-11 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
                      <Play
                        className="ml-0.5 size-5 fill-current"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                  <span className="absolute bottom-2 right-2 flex size-6 items-center justify-center rounded-full bg-black/65 text-white">
                    <VolumeX className="size-3" aria-hidden="true" />
                  </span>
                </>
              )}
            </div>

            <div className="flex shrink-0 items-center justify-between px-3 pt-2">
              <div className="flex items-center gap-3">
                <Heart className="size-5" aria-hidden="true" />
                <span className="flex items-center gap-1">
                  <MessageCircle className="size-5" aria-hidden="true" />
                  <span className="text-[9px] font-semibold">
                    {formatCount(instagram.comments)}
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <Send className="size-5" aria-hidden="true" />
                  <span className="text-[9px] font-semibold">
                    {formatCount(instagram.shares)}
                  </span>
                </span>
              </div>
              <span className="flex items-center gap-1">
                <Bookmark className="size-5" aria-hidden="true" />
                <span className="text-[9px] font-semibold">
                  {formatCount(instagram.saves)}
                </span>
              </span>
            </div>

            <div className="shrink-0 px-3 pt-1.5 text-[10px] font-semibold">
              Liked by <span className="font-semibold">{instagram.likedBy}</span>{" "}
              and {formatCount(instagram.likes)} others
            </div>

            <div className="shrink-0 px-3 pt-1 text-[10px] leading-snug">
              <span className="font-semibold">{instagram.handle}</span>{" "}
              {instagram.caption}
            </div>

            <div className="shrink-0 px-3 pt-1 text-[10px] text-gray-500">
              View all {formatCount(instagram.comments)} comments
            </div>

            <div className="mt-auto flex shrink-0 items-center justify-around border-t border-gray-200 px-2 py-2">
              <Home className="size-5" aria-hidden="true" />
              <Search className="size-5" aria-hidden="true" />
              <Clapperboard className="size-5" aria-hidden="true" />
              <ShoppingBag className="size-5" aria-hidden="true" />
              <span className="relative inline-flex size-6 items-center justify-center rounded-full border border-gray-300 p-0.5">
                <Image
                  src="/kayu-story-logo.png"
                  alt=""
                  fill
                  sizes="24px"
                  className="rounded-full object-contain"
                />
                <span className="absolute -right-1 -top-1 size-2.5 rounded-full bg-red-500 ring-2 ring-white" />
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute left-1/2 top-1.5 z-40 h-5 w-[80px] -translate-x-1/2 rounded-full bg-black">
            <span className="absolute right-2.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-[#17171a] ring-1 ring-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}
