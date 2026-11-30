import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

export interface CountryDialOption {
  iso: string;
  name: string;
  dialCode: string;
  flag: string;
}

const COUNTRY_OPTIONS: CountryDialOption[] = [
  { iso: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
  { iso: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
  { iso: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
  { iso: 'AE', name: 'United Arab Emirates', dialCode: '+971', flag: '🇦🇪' },
  { iso: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
  { iso: 'MT', name: 'Malta', dialCode: '+356', flag: '🇲🇹' },
  { iso: 'CY', name: 'Cyprus', dialCode: '+357', flag: '🇨🇾' },
  { iso: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
  { iso: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
  { iso: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
  { iso: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
  { iso: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
  { iso: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
  { iso: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
  { iso: 'PT', name: 'Portugal', dialCode: '+351', flag: '🇵🇹' },
  { iso: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
  { iso: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
  { iso: 'IE', name: 'Ireland', dialCode: '+353', flag: '🇮🇪' },
  { iso: 'PL', name: 'Poland', dialCode: '+48', flag: '🇵🇱' },
  { iso: 'RO', name: 'Romania', dialCode: '+40', flag: '🇷🇴' },
  { iso: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
  { iso: 'MX', name: 'Mexico', dialCode: '+52', flag: '🇲🇽' },
  { iso: 'CO', name: 'Colombia', dialCode: '+57', flag: '🇨🇴' },
  { iso: 'AR', name: 'Argentina', dialCode: '+54', flag: '🇦🇷' },
  { iso: 'CL', name: 'Chile', dialCode: '+56', flag: '🇨🇱' },
  { iso: 'PE', name: 'Peru', dialCode: '+51', flag: '🇵🇪' },
  { iso: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
  { iso: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
  { iso: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾' },
  { iso: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭' },
  { iso: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳' },
  { iso: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
  { iso: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷' },
  { iso: 'HK', name: 'Hong Kong', dialCode: '+852', flag: '🇭🇰' },
  { iso: 'BD', name: 'Bangladesh', dialCode: '+880', flag: '🇧🇩' },
  { iso: 'LK', name: 'Sri Lanka', dialCode: '+94', flag: '🇱🇰' },
  { iso: 'NP', name: 'Nepal', dialCode: '+977', flag: '🇳🇵' },
  { iso: 'PK', name: 'Pakistan', dialCode: '+92', flag: '🇵🇰' },
  { iso: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦' },
  { iso: 'QA', name: 'Qatar', dialCode: '+974', flag: '🇶🇦' },
  { iso: 'KW', name: 'Kuwait', dialCode: '+965', flag: '🇰🇼' },
  { iso: 'BH', name: 'Bahrain', dialCode: '+973', flag: '🇧🇭' },
  { iso: 'OM', name: 'Oman', dialCode: '+968', flag: '🇴🇲' },
  { iso: 'TR', name: 'Turkey', dialCode: '+90', flag: '🇹🇷' },
  { iso: 'IL', name: 'Israel', dialCode: '+972', flag: '🇮🇱' },
  { iso: 'NG', name: 'Nigeria', dialCode: '+234', flag: '🇳🇬' },
  { iso: 'KE', name: 'Kenya', dialCode: '+254', flag: '🇰🇪' },
  { iso: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦' },
  { iso: 'GH', name: 'Ghana', dialCode: '+233', flag: '🇬🇭' },
  { iso: 'EG', name: 'Egypt', dialCode: '+20', flag: '🇪🇬' },
  { iso: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿' },
];

const SORTED_BY_DIAL_LEN = [...COUNTRY_OPTIONS].sort(
  (a, b) => b.dialCode.length - a.dialCode.length
);

interface PhoneInputWithCountryProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  compact?: boolean;
}

export const PhoneInputWithCountry: React.FC<PhoneInputWithCountryProps> = ({
  value,
  onChange,
  required = false,
  placeholder = '**********',
  compact = false,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<CountryDialOption>(COUNTRY_OPTIONS[0]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const localNumber = useMemo(() => {
    if (!value) return '';
    if (value.startsWith(`${selectedCountry.dialCode} `)) {
      return value.slice(selectedCountry.dialCode.length + 1);
    }
    if (value.startsWith(selectedCountry.dialCode)) {
      return value.slice(selectedCountry.dialCode.length).trimStart();
    }
    return value;
  }, [value, selectedCountry]);

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRY_OPTIONS;
    return COUNTRY_OPTIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    );
  }, [search]);

  const handleSelectCountry = (country: CountryDialOption) => {
    setSelectedCountry(country);
    setOpen(false);
    setSearch('');
    if (localNumber.trim()) {
      onChange(`${country.dialCode} ${localNumber.trim()}`);
    }
    inputRef.current?.focus();
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (!raw.trim()) {
      onChange('');
      return;
    }

    if (raw.trim().startsWith('+')) {
      const trimmed = raw.trim();
      const matched = SORTED_BY_DIAL_LEN.find((c) => trimmed.startsWith(c.dialCode));
      if (matched) {
        setSelectedCountry(matched);
        const digits = trimmed.slice(matched.dialCode.length).replace(/\D/g, '').slice(0, 10);
        onChange(digits ? `${matched.dialCode} ${digits}` : '');
        return;
      }
    }

    const digits = raw.replace(/\D/g, '').slice(0, 10);
    onChange(digits ? `${selectedCountry.dialCode} ${digits}` : '');
  };

  const padY = compact ? 'py-2.5' : 'py-3';

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-stretch w-full bg-black/40 border border-white/10 rounded-xl focus-within:border-[#FF5B14] transition">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={`Select country code (${selectedCountry.name} ${selectedCountry.dialCode})`}
          aria-expanded={open}
          className={`flex items-center gap-1.5 pl-3 pr-2.5 ${padY} border-r border-white/10 text-sm text-white hover:bg-white/5 rounded-l-xl transition cursor-pointer shrink-0`}
        >
          <span className="text-base leading-none" aria-hidden="true">
            {selectedCountry.flag}
          </span>
          <span className="font-mono text-xs sm:text-sm text-gray-200">
            {selectedCountry.dialCode}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <input
          ref={inputRef}
          type="tel"
          inputMode="numeric"
          maxLength={10}
          pattern="[0-9]{10}"
          title="Please enter a 10-digit phone number"
          required={required}
          placeholder={placeholder}
          value={localNumber}
          onChange={handleNumberChange}
          className={`w-full min-w-0 px-3.5 ${padY} bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none rounded-r-xl`}
        />
      </div>

      {open && (
        <div className="absolute left-0 right-0 sm:w-72 mt-1.5 z-50 bg-[#101420] border border-white/15 rounded-xl shadow-2xl overflow-hidden">
          <div className="p-2 border-b border-white/10">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or +code..."
                className="w-full pl-8 pr-2.5 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B14]"
              />
            </div>
          </div>

          <div className="max-h-52 overflow-y-auto py-1">
            {filteredCountries.length === 0 ? (
              <p className="px-3 py-3 text-xs text-gray-500 text-center">No country found</p>
            ) : (
              filteredCountries.map((country) => {
                const isSelected = country.iso === selectedCountry.iso;
                return (
                  <button
                    key={country.iso}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={`w-full px-3 py-2 flex items-center justify-between text-left text-xs transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF5B14]/15 text-white'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="text-base leading-none shrink-0" aria-hidden="true">
                        {country.flag}
                      </span>
                      <span className="truncate">{country.name}</span>
                    </span>
                    <span className="font-mono text-gray-400 shrink-0 ml-2">
                      {country.dialCode}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
