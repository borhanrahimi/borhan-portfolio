"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { countries, countryVars, type CountryId } from "@/content/countries";

/**
 * Kuwait — Iran — UAE — China — United States, as tabs. Arrow keys, Home, and
 * End move between countries (the WAI-ARIA tabs pattern, selection follows focus).
 */
export default function CountrySelector({
  selected,
  onSelect,
  panelId,
  visited,
}: {
  selected: CountryId;
  onSelect: (id: CountryId) => void;
  panelId: string;
  /** Countries already opened: each gets a small stamp mark (the passport Easter egg). */
  visited: CountryId[];
}) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (index: number) => {
    const next = (index + countries.length) % countries.length;
    onSelect(countries[next].id);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: countries.length - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      move(keys[event.key]);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Countries that shaped me"
      // Five columns, each topped by a line in its country's color.
      className="grid grid-cols-5 gap-2 sm:gap-6"
    >
      {countries.map((country, i) => {
        const isSelected = country.id === selected;
        return (
          <button
            key={country.id}
            ref={(element) => {
              tabs.current[i] = element;
            }}
            type="button"
            role="tab"
            id={`country-tab-${country.id}`}
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(country.id)}
            onKeyDown={(event) => onKeyDown(event, i)}
            style={countryVars(country)}
            className="country-scope group relative min-w-0 pt-3 pb-4 text-left focus-visible:outline-offset-2 sm:pt-3.5"
          >
            {/* Every country's line; the selected one is drawn thicker. */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-country-art"
            />
            {isSelected && (
              <motion.span
                aria-hidden="true"
                layoutId="country-marker"
                transition={{ type: "spring", stiffness: 320, damping: 34 }}
                className="absolute inset-x-0 -top-px h-1 bg-country-art"
              />
            )}
            <span
              className={`block truncate text-[13px] font-medium tracking-tight transition-colors duration-300 sm:text-[15px] ${
                isSelected ? "text-country" : "text-ink"
              }`}
            >
              <span className="sm:hidden">{country.shortName}</span>
              <span className="max-sm:hidden">{country.name}</span>
              {/* A tiny stamp once this country is in the passport. */}
              {visited.includes(country.id) && (
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block size-1.5 rounded-full bg-country-art align-middle ring-2 ring-country-art/25"
                />
              )}
            </span>
            <span className="mt-0.5 hidden truncate text-xs text-muted sm:block">
              {country.role}
            </span>
          </button>
        );
      })}
    </div>
  );
}
