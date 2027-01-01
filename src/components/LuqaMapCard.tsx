import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { PHARMACY_INFO } from '../pharmacyData';

export function LuqaMapCard() {
  return (
    <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8E7E2] bg-[#F7FAF9] h-full min-h-[340px]">
      {/* Architectural vector street map of 25 Triq Dun Pawl, Hal Luqa */}
      <div className="relative flex-1 min-h-[240px] w-full overflow-hidden bg-[#EEF5F2]">
        <svg
          viewBox="0 0 600 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full object-cover"
          role="img"
          aria-label="Illustrated location map showing St. Andrew's Pharmacy at 25 Triq Dun Pawl in Ħal Luqa, Malta"
        >
          {/* Subtle limestone & sage urban block fills */}
          <rect width="600" height="360" fill="#EFF5F2" />

          {/* Urban building footprints */}
          <g fill="#E2EDE9" stroke="#D1E1DB" strokeWidth="1">
            <rect x="34" y="28" width="118" height="72" rx="6" />
            <rect x="176" y="28" width="142" height="66" rx="6" />
            <rect x="348" y="24" width="110" height="78" rx="6" />
            <rect x="480" y="34" width="90" height="68" rx="6" />

            <rect x="34" y="136" width="108" height="88" rx="6" />
            <rect x="184" y="132" width="128" height="90" rx="6" />
            <rect x="352" y="136" width="106" height="84" rx="6" />
            <rect x="482" y="132" width="88" height="92" rx="6" />

            <rect x="40" y="256" width="122" height="76" rx="6" />
            <rect x="192" y="256" width="120" height="74" rx="6" />
            <rect x="350" y="254" width="104" height="78" rx="6" />
            <rect x="478" y="256" width="92" height="76" rx="6" />
          </g>

          {/* Village Parish Square accent */}
          <rect x="196" y="144" width="104" height="66" rx="8" fill="#DCECE6" stroke="#BBD6CC" strokeWidth="1" />

          {/* Secondary roads */}
          <path
            d="M 162 0 L 162 360 M 332 0 L 332 360 M 468 0 L 468 360"
            stroke="#FFFFFF"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 0 238 L 600 238"
            stroke="#FFFFFF"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Main street: Triq Dun Pawl */}
          <path
            d="M 0 116 L 600 116"
            stroke="#FFFFFF"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M 0 116 L 600 116"
            stroke="#C5DDD5"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Subtle road edge hairlines */}
          <path
            d="M 0 105 L 600 105 M 0 127 L 600 127"
            stroke="#D1E2DC"
            strokeWidth="1"
          />

          {/* Street name labels */}
          <text
            x="92"
            y="120"
            fill="#0F6E57"
            fontSize="11"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.04em"
          >
            TRIQ DUN PAWL
          </text>
          <text
            x="398"
            y="120"
            fill="#476B61"
            fontSize="10"
            fontWeight="500"
            fontFamily="Inter, sans-serif"
            letterSpacing="0.04em"
          >
            TRIQ DUN PAWL
          </text>
          <text
            x="248"
            y="181"
            textAnchor="middle"
            fill="#567A70"
            fontSize="10"
            fontWeight="500"
            fontFamily="Inter, sans-serif"
          >
            Ħal Luqa Centre
          </text>
          <text
            x="402"
            y="242"
            fill="#5F8278"
            fontSize="10"
            fontWeight="500"
            fontFamily="Inter, sans-serif"
          >
            Triq Santa Marija
          </text>

          {/* Pharmacy pin highlight halo */}
          <circle cx="300" cy="116" r="36" fill="#0F6E57" fillOpacity="0.10" />
          <circle cx="300" cy="116" r="22" fill="#0F6E57" fillOpacity="0.16" />

          {/* Pin marker */}
          <g transform="translate(280, 62)">
            <path
              d="M20 0C8.954 0 0 8.954 0 20C0 34 20 52 20 52C20 52 40 34 40 20C40 8.954 31.046 0 20 0Z"
              fill="#0F6E57"
            />
            <circle cx="20" cy="19" r="12" fill="#FFFFFF" />
            <rect x="18" y="12.5" width="4" height="13" rx="1" fill="#0F6E57" />
            <rect x="13.5" y="17" width="13" height="4" rx="1" fill="#0F6E57" />
          </g>

          {/* Pin callout label */}
          <g transform="translate(206, 146)">
            <rect
              x="0"
              y="0"
              width="188"
              height="44"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBE0D9"
              strokeWidth="1"
            />
            <text
              x="94"
              y="19"
              textAnchor="middle"
              fill="#072E25"
              fontSize="12"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
            >
              St. Andrew&apos;s Pharmacy
            </text>
            <text
              x="94"
              y="34"
              textAnchor="middle"
              fill="#4E6E65"
              fontSize="10.5"
              fontWeight="500"
              fontFamily="Inter, sans-serif"
            >
              25 Triq Dun Pawl · LQA 1724
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom map card bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D8E7E2] bg-white px-5 py-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF7] text-[#0F6E57]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#072E25]">
              25 Triq Dun Pawl, Ħal Luqa
            </p>
            <p className="text-xs text-[#4E6E65]">
              LQA 1724 · Central village location in Malta
            </p>
          </div>
        </div>

        <a
          href={PHARMACY_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F6E57] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#072E25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E57] whitespace-nowrap shrink-0"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Open Google Maps Pin</span>
          <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
