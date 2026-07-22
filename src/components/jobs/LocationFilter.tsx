'use client'
import { useState } from 'react'
import {
  FilterDropdownButton,
  LocationQuickPickButton,
  LocationChipRemoveButton,
  LocationResetIconButton,
  LocationResultRowButton,
  SearchClearButton,
} from '@/components/Buttons'

// Same option sets as the Recommend tab's location dropdown, so the two tabs
// share one control. (Kept here so Direct Hire is self-contained; a future
// cleanup can lift these + the JSX into one shared source used by both.)
const LOC_QUICK = ['United States', 'Canada', 'United Kingdom', 'Europe', 'Asia Pacific']
const LOC_ALL = [
  'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA',
  'Los Angeles, CA', 'Chicago, IL', 'Boston, MA', 'Denver, CO',
  'Atlanta, GA', 'Miami, FL', 'Dallas, TX', 'Portland, OR', 'San Diego, CA',
  'Toronto, ON', 'Vancouver, BC', 'Montreal, QC', 'Calgary, AB',
  'London, UK', 'Manchester, UK', 'Edinburgh, UK', 'Bristol, UK',
  'Berlin, Germany', 'Munich, Germany', 'Hamburg, Germany',
  'Amsterdam, Netherlands', 'Paris, France', 'Stockholm, Sweden',
  'Zurich, Switzerland', 'Dublin, Ireland', 'Barcelona, Spain',
  'Madrid, Spain', 'Milan, Italy', 'Rome, Italy', 'Lisbon, Portugal',
  'Copenhagen, Denmark', 'Oslo, Norway', 'Helsinki, Finland',
  'Warsaw, Poland', 'Prague, Czech Republic', 'Vienna, Austria',
  'Singapore', 'Tokyo, Japan', 'Osaka, Japan',
  'Sydney, Australia', 'Melbourne, Australia', 'Brisbane, Australia',
  'Seoul, South Korea', 'Hong Kong', 'Taipei, Taiwan',
  'Shanghai, China', 'Beijing, China', 'Shenzhen, China',
  'Bangalore, India', 'Mumbai, India', 'Delhi, India', 'Hyderabad, India',
  'Dubai, UAE', 'Abu Dhabi, UAE', 'Tel Aviv, Israel',
  'São Paulo, Brazil', 'Buenos Aires, Argentina', 'Mexico City, Mexico',
  'Bogotá, Colombia', 'Santiago, Chile',
]

function fdropLabel(selected: Set<string>, fallback: string) {
  if (selected.size === 0) return fallback
  const first = Array.from(selected)[0]
  if (selected.size === 1) return first
  return <>{first}<span className="jb-fdrop-count">+{selected.size - 1}</span></>
}

type Props = {
  open: boolean
  onToggleOpen: () => void
  selected: Set<string>
  onToggle: (loc: string) => void
  onReset: () => void
  /** Panel alignment. Default 'left' — right for a right-most trigger. */
  align?: 'left' | 'right'
  /** data attribute used by the parent's outside-click handler. */
  dataAttr?: string
}

export default function LocationFilter({
  open,
  onToggleOpen,
  selected,
  onToggle,
  onReset,
  align = 'left',
  dataAttr = 'data-dh-filter',
}: Props) {
  const [locSearch, setLocSearch] = useState('')
  const matches = LOC_ALL.filter(c => c.toLowerCase().includes(locSearch.toLowerCase()))

  return (
    <div className="jb-drop-wrap" {...{ [dataAttr]: 'location' }}>
      <FilterDropdownButton open={open} active={selected.size > 0} onClick={onToggleOpen}>
        {fdropLabel(selected, 'Location')}
      </FilterDropdownButton>
      {open && (
        <div className={`jb-filter-panel jb-filter-panel--loc${align === 'right' ? ' jb-filter-panel--right' : ''}`}>
          <div className="jb-panel-label-row">
            <p className="jb-panel-label">Quick pick</p>
            <LocationResetIconButton onClick={() => { onReset(); setLocSearch('') }} />
          </div>
          <div className="jb-loc-quick">
            {LOC_QUICK.map(r => (
              <LocationQuickPickButton key={r} active={selected.has(r)} onClick={() => onToggle(r)}>
                {r}
              </LocationQuickPickButton>
            ))}
          </div>
          <div className="jb-loc-combobox">
            <div className="jb-loc-input-area">
              {Array.from(selected).map(loc => (
                <span key={loc} className="jb-loc-inline-chip">
                  {loc}
                  <LocationChipRemoveButton onClick={e => { e.stopPropagation(); onToggle(loc) }} />
                </span>
              ))}
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ color: 'var(--color-text-second-2)', flexShrink: 0 }}><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              <input
                className="jb-loc-text-input"
                placeholder={selected.size === 0 ? 'Search city or country…' : ''}
                value={locSearch}
                onChange={e => setLocSearch(e.target.value)}
              />
              {locSearch && (
                <SearchClearButton onClick={() => setLocSearch('')} className="jb-loc-searchbox-clear" />
              )}
            </div>
            {locSearch && (
              <div className="jb-loc-dropdown">
                {matches.map(city => (
                  <LocationResultRowButton key={city} selected={selected.has(city)} onClick={() => { onToggle(city); setLocSearch('') }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                    {city}
                    {selected.has(city) && <svg className="jb-loc-check" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>}
                  </LocationResultRowButton>
                ))}
                {matches.length === 0 && <p className="jb-loc-no-results">No cities found</p>}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
