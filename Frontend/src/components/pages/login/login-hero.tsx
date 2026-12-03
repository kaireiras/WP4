import * as React from 'react'
import Autoplay from 'embla-carousel-autoplay'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '#/components/ui/shadcn/carousel'
import { cn } from '#/lib/utils'

interface AvatarPalette {
  bg: string
  skin: string
  hair: string
  shirt: string
}

const AVATAR_PALETTES: Array<AvatarPalette> = [
  { bg: '#D6E4FF', skin: '#F2C6A0', hair: '#2E2E2E', shirt: '#1166D8' },
  { bg: '#DCFCE7', skin: '#E0AC69', hair: '#1F2937', shirt: '#16A34A' },
  { bg: '#FEF3C7', skin: '#F1C27D', hair: '#3B2F2F', shirt: '#D97706' },
  { bg: '#FCE7F3', skin: '#FFDBAC', hair: '#4A2C2A', shirt: '#DB2777' },
  { bg: '#E0E7FF', skin: '#C68642', hair: '#111827', shirt: '#4F46E5' },
  { bg: '#CCFBF1', skin: '#F2C6A0', hair: '#27272A', shirt: '#0D9488' },
  { bg: '#FEE2E2', skin: '#E0AC69', hair: '#374151', shirt: '#DC2626' },
]

const TEAM_MEMBERS = [
  { name: 'Bintang Ahimsa Pradana', paletteIndex: 0 },
  { name: 'Iqro Septendi', paletteIndex: 4 },
  { name: 'Shifan Windraya Prassasti', paletteIndex: 2 },
  { name: 'Ajeng Tyas Rahmawati', paletteIndex: 3 },
  { name: 'Febrin Ervika Fardah', paletteIndex: 5 },
  { name: 'Salwa Nur Aini', paletteIndex: 1 },
  { name: 'Muhammad Fathinnur Akrom Aziz', paletteIndex: 6 },
  { name: 'Nisrina Putri Fatimah Azzahra', paletteIndex: 3 },
  { name: 'Gunael Alexander Silalahi', paletteIndex: 0 },
  { name: 'Rakai Ahmad Maulana', paletteIndex: 2 },
  { name: 'Fauzan Trisuladana', paletteIndex: 4 },
  { name: 'Naufal Sidqi Mudzaffar', paletteIndex: 1 },
  { name: 'Abizhar Bramantya Muhajir', paletteIndex: 5 },
  { name: 'Ilyas Majid', paletteIndex: 6 },
]

function MemberAvatarSvg({ palette }: { palette: AvatarPalette }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="size-7 rounded-full shrink-0"
      aria-hidden="true"
    >
      <circle cx="22" cy="22" r="22" fill={palette.bg} />
      <circle cx="22" cy="17" r="7.5" fill={palette.skin} />
      <path
        d="M14.5 15.5C14.5 11.3579 17.8579 8 22 8C26.1421 8 29.5 11.3579 29.5 15.5C29.5 16.5 29 17.5 28 17C26.5 14.5 24 13.5 21 13.5C18 13.5 16 14.8 15 17C14.6 16.8 14.5 16.2 14.5 15.5Z"
        fill={palette.hair}
      />
      <path
        d="M9 40C9 32.8203 14.8203 27 22 27C29.1797 27 35 32.8203 35 40V44H9V40Z"
        fill={palette.shirt}
      />
    </svg>
  )
}

export interface LoginHeroProps {
  className?: string
}

export function LoginHero({ className }: LoginHeroProps) {
  const autoplay = React.useRef(
    Autoplay({ delay: 2500, stopOnInteraction: false, stopOnMouseEnter: true }),
  )

  return (
    <div
      className={cn(
        'w-full h-full flex flex-col items-center justify-between p-8 sm:p-12 lg:p-16 bg-white dark:bg-neutral-n800 select-none transition-colors',
        className,
      )}
    >
      <div className="h-6" aria-hidden="true" />

      {/* Brand Area */}
      <div className="flex flex-col items-center text-center max-w-2xl mx-auto my-auto py-6">
        {/* Logo UGM */}
        <div className="w-48 h-48 sm:w-60 sm:h-60 lg:w-72 lg:h-72 mb-6 sm:mb-8 shrink-0 flex items-center justify-center">
          <img
            src="/logo-ugm.svg"
            alt="Logo Universitas Gadjah Mada"
            className="w-full h-full object-contain drop-shadow-sm select-none"
            loading="eager"
          />
        </div>

        {/* Brand Titles */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600 tracking-tight leading-tight mb-2 sm:mb-3">
          Pendeteksi Keramaian
        </h2>
        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-600 tracking-tight leading-snug mb-1">
          Departemen Teknik Elektro Dan Informatika
        </h3>
        <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-600 tracking-tight leading-snug">
          Universitas Gadjah Mada
        </h4>

        {/* Team Member Names Carousel */}
        <div className="mt-8 w-full max-w-sm px-10">
          <Carousel
            opts={{ align: 'center', loop: true }}
            plugins={[autoplay.current]}
            className="w-full"
          >
            <CarouselContent>
              {TEAM_MEMBERS.map((member) => (
                <CarouselItem key={member.name}>
                  <div className="inline-flex items-center justify-center gap-2.5 w-full py-1.5 px-3.5 rounded-full bg-primary-50/70 dark:bg-primary-950/40 border border-primary-100 dark:border-primary-800/60">
                    <MemberAvatarSvg
                      palette={AVATAR_PALETTES[member.paletteIndex]}
                    />
                    <span className="text-sm font-semibold text-primary-700 dark:text-primary-300 tracking-tight truncate">
                      {member.name}
                    </span>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-9 size-7 border-primary-200 dark:border-primary-800 text-primary-600 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-950/50" />
            <CarouselNext className="-right-9 size-7 border-primary-200 dark:border-primary-800 text-primary-600 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-950/50" />
          </Carousel>
        </div>
      </div>

      {/* Status Pill */}
      <div className="pt-4 flex justify-center w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success-50 text-white shadow-xs">
          <span className="size-2 rounded-full bg-success-20 shrink-0 animate-pulse" />
          <span className="text-xs font-normal tracking-wide">Connected</span>
        </div>
      </div>
    </div>
  )
}
