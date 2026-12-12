import Image from "next/image";
import Link from "next/link";
import type { Country } from "@/lib/countries";

export function CountryBanner({ country }: { country: Country }) {
  return (
    <Link
      href={`/countries/${country.slug}`}
      className="group relative block min-h-40 overflow-hidden rounded-2xl bg-[#163a8a] shadow-sm"
    >
      {country.photo ? (
        <Image
          src={country.photo}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
      ) : (
        <Image
          src={country.flag}
          alt=""
          fill
          className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-[#0d2158]/85 via-[#0d2158]/25 to-transparent" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white">
        <span>
          <span className="block text-lg font-bold leading-tight">{country.name}</span>
          <span className="text-xs text-white/85">{country.universitiesListed} universities listed</span>
        </span>
        <Image
          src={country.flag}
          alt=""
          width={36}
          height={24}
          className="h-6 w-9 rounded-sm object-cover ring-1 ring-white/70"
        />
      </span>
    </Link>
  );
}
