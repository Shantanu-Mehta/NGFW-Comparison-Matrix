import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';

export default function FilterSidebar({
  searchQuery,
  setSearchQuery,
  categoriesList,
  selectedCategories,
  setSelectedCategories,
  formFactorsList,
  selectedFormFactors,
  setSelectedFormFactors,
  selectedThroughputs,
  setSelectedThroughputs,
  selectedThreatProtection,
  setSelectedThreatProtection,
  selectedIPsecVPN,
  setSelectedIPsecVPN,
  selectedIPS,
  setSelectedIPS,
  selectedSessions,
  setSelectedSessions,
  selectedNewSessions,
  setSelectedNewSessions,
  selectedLocalStorage,
  setSelectedLocalStorage,
  selectedPower,
  setSelectedPower,
  toggleFilter,
  clearFilters
}) {
  // Local accordion state variables
  const [isCategoryExpanded, setIsCategoryExpanded] = useState(true);
  const [isThroughputExpanded, setIsThroughputExpanded] = useState(true);
  const [isThreatProtectionExpanded, setIsThreatProtectionExpanded] = useState(false);
  const [isIPsecExpanded, setIsIPsecExpanded] = useState(false);
  const [isIPSExpanded, setIsIPSExpanded] = useState(false);
  const [isSessionsExpanded, setIsSessionsExpanded] = useState(false);
  const [isNewSessionsExpanded, setIsNewSessionsExpanded] = useState(false);
  const [isLocalStorageExpanded, setIsLocalStorageExpanded] = useState(false);
  const [isPowerExpanded, setIsPowerExpanded] = useState(false);
  const [isFormFactorExpanded, setIsFormFactorExpanded] = useState(false);

  return (
    <aside className="filter-sidebar">
      {/* SEARCH BAR */}
      <div className="filter-section">
        <h3 className="filter-section-title">Search</h3>
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search model, throughput, sessions, power..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* CATEGORY FILTER */}
      {categoriesList.length > 0 && (
        <div className="filter-section">
          <div className="filter-section-title collapsible-header" onClick={() => setIsCategoryExpanded(!isCategoryExpanded)}>
            <span>Deployment Category</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {selectedCategories.length > 0 && (
                <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedCategories([]); }}>Clear</button>
              )}
              {isCategoryExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          </div>
          {isCategoryExpanded && (
            <div className="filter-checkbox-list">
              {categoriesList.map(cat => (
                <label key={cat} className="filter-label">
                  <input 
                    type="checkbox" 
                    className="filter-checkbox" 
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* THROUGHPUT FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsThroughputExpanded(!isThroughputExpanded)}>
          <span>Firewall Throughput</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedThroughputs.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedThroughputs([]); }}>Clear</button>
            )}
            {isThroughputExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isThroughputExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThroughputs.includes('entry')}
                onChange={() => toggleFilter(selectedThroughputs, setSelectedThroughputs, 'entry')}
              />
              <span>Entry (&lt; 1 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThroughputs.includes('mid')}
                onChange={() => toggleFilter(selectedThroughputs, setSelectedThroughputs, 'mid')}
              />
              <span>Mid-Range (1 - 10 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThroughputs.includes('high')}
                onChange={() => toggleFilter(selectedThroughputs, setSelectedThroughputs, 'high')}
              />
              <span>High-End (10 - 100 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThroughputs.includes('hyperscale')}
                onChange={() => toggleFilter(selectedThroughputs, setSelectedThroughputs, 'hyperscale')}
              />
              <span>Hyperscale (&gt; 100 Gbps)</span>
            </label>
          </div>
        )}
      </div>

      {/* THREAT PROTECTION FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsThreatProtectionExpanded(!isThreatProtectionExpanded)}>
          <span>Threat Protection</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedThreatProtection.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedThreatProtection([]); }}>Clear</button>
            )}
            {isThreatProtectionExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isThreatProtectionExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThreatProtection.includes('entry')}
                onChange={() => toggleFilter(selectedThreatProtection, setSelectedThreatProtection, 'entry')}
              />
              <span>Entry (&lt; 1 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThreatProtection.includes('mid')}
                onChange={() => toggleFilter(selectedThreatProtection, setSelectedThreatProtection, 'mid')}
              />
              <span>Mid-Range (1 - 10 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThreatProtection.includes('high')}
                onChange={() => toggleFilter(selectedThreatProtection, setSelectedThreatProtection, 'high')}
              />
              <span>High-End (10 - 50 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedThreatProtection.includes('hyperscale')}
                onChange={() => toggleFilter(selectedThreatProtection, setSelectedThreatProtection, 'hyperscale')}
              />
              <span>Hyperscale (&gt; 50 Gbps)</span>
            </label>
          </div>
        )}
      </div>

      {/* IPSEC VPN FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsIPsecExpanded(!isIPsecExpanded)}>
          <span>IPsec VPN Throughput</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedIPsecVPN.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedIPsecVPN([]); }}>Clear</button>
            )}
            {isIPsecExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isIPsecExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPsecVPN.includes('entry')}
                onChange={() => toggleFilter(selectedIPsecVPN, setSelectedIPsecVPN, 'entry')}
              />
              <span>Entry (&lt; 5 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPsecVPN.includes('mid')}
                onChange={() => toggleFilter(selectedIPsecVPN, setSelectedIPsecVPN, 'mid')}
              />
              <span>Mid-Range (5 - 20 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPsecVPN.includes('high')}
                onChange={() => toggleFilter(selectedIPsecVPN, setSelectedIPsecVPN, 'high')}
              />
              <span>High-End (20 - 100 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPsecVPN.includes('hyperscale')}
                onChange={() => toggleFilter(selectedIPsecVPN, setSelectedIPsecVPN, 'hyperscale')}
              />
              <span>Hyperscale (&gt; 100 Gbps)</span>
            </label>
          </div>
        )}
      </div>

      {/* IPS THROUGHPUT FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsIPSExpanded(!isIPSExpanded)}>
          <span>IPS Throughput</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedIPS.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedIPS([]); }}>Clear</button>
            )}
            {isIPSExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isIPSExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPS.includes('entry')}
                onChange={() => toggleFilter(selectedIPS, setSelectedIPS, 'entry')}
              />
              <span>Entry (&lt; 1 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPS.includes('mid')}
                onChange={() => toggleFilter(selectedIPS, setSelectedIPS, 'mid')}
              />
              <span>Mid-Range (1 - 10 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPS.includes('high')}
                onChange={() => toggleFilter(selectedIPS, setSelectedIPS, 'high')}
              />
              <span>High-End (10 - 50 Gbps)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedIPS.includes('hyperscale')}
                onChange={() => toggleFilter(selectedIPS, setSelectedIPS, 'hyperscale')}
              />
              <span>Hyperscale (&gt; 50 Gbps)</span>
            </label>
          </div>
        )}
      </div>

      {/* CONCURRENT SESSIONS CAPACITY FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsSessionsExpanded(!isSessionsExpanded)}>
          <span>Concurrent Sessions</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedSessions.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedSessions([]); }}>Clear</button>
            )}
            {isSessionsExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isSessionsExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedSessions.includes('entry')}
                onChange={() => toggleFilter(selectedSessions, setSelectedSessions, 'entry')}
              />
              <span>Entry (&lt; 1M)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedSessions.includes('mid')}
                onChange={() => toggleFilter(selectedSessions, setSelectedSessions, 'mid')}
              />
              <span>Mid-Range (1M - 10M)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedSessions.includes('high')}
                onChange={() => toggleFilter(selectedSessions, setSelectedSessions, 'high')}
              />
              <span>High-End (10M - 100M)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedSessions.includes('hyperscale')}
                onChange={() => toggleFilter(selectedSessions, setSelectedSessions, 'hyperscale')}
              />
              <span>Hyperscale (&gt; 100M)</span>
            </label>
          </div>
        )}
      </div>

      {/* NEW SESSIONS FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsNewSessionsExpanded(!isNewSessionsExpanded)}>
          <span>New Sessions / Sec</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedNewSessions.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedNewSessions([]); }}>Clear</button>
            )}
            {isNewSessionsExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isNewSessionsExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedNewSessions.includes('entry')}
                onChange={() => toggleFilter(selectedNewSessions, setSelectedNewSessions, 'entry')}
              />
              <span>Entry (&lt; 50K)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedNewSessions.includes('mid')}
                onChange={() => toggleFilter(selectedNewSessions, setSelectedNewSessions, 'mid')}
              />
              <span>Mid-Range (50K - 250K)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedNewSessions.includes('high')}
                onChange={() => toggleFilter(selectedNewSessions, setSelectedNewSessions, 'high')}
              />
              <span>High-End (250K - 1M)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedNewSessions.includes('hyperscale')}
                onChange={() => toggleFilter(selectedNewSessions, setSelectedNewSessions, 'hyperscale')}
              />
              <span>Hyperscale (&gt; 1M)</span>
            </label>
          </div>
        )}
      </div>

      {/* LOCAL STORAGE FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsLocalStorageExpanded(!isLocalStorageExpanded)}>
          <span>Local Storage</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedLocalStorage.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedLocalStorage([]); }}>Clear</button>
            )}
            {isLocalStorageExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isLocalStorageExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedLocalStorage.includes('none')}
                onChange={() => toggleFilter(selectedLocalStorage, setSelectedLocalStorage, 'none')}
              />
              <span>No Local Storage (None / N/A)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedLocalStorage.includes('entry')}
                onChange={() => toggleFilter(selectedLocalStorage, setSelectedLocalStorage, 'entry')}
              />
              <span>Entry Level (&lt; 120 GB)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedLocalStorage.includes('mid')}
                onChange={() => toggleFilter(selectedLocalStorage, setSelectedLocalStorage, 'mid')}
              />
              <span>Mid Range (120 - 500 GB)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedLocalStorage.includes('high')}
                onChange={() => toggleFilter(selectedLocalStorage, setSelectedLocalStorage, 'high')}
              />
              <span>High Capacity (&gt; 500 GB)</span>
            </label>
          </div>
        )}
      </div>

      {/* POWER SUPPLIES FILTER */}
      <div className="filter-section">
        <div className="filter-section-title collapsible-header" onClick={() => setIsPowerExpanded(!isPowerExpanded)}>
          <span>Power Supplies</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {selectedPower.length > 0 && (
              <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedPower([]); }}>Clear</button>
            )}
            {isPowerExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </div>
        </div>
        {isPowerExpanded && (
          <div className="filter-checkbox-list">
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedPower.includes('dual')}
                onChange={() => toggleFilter(selectedPower, setSelectedPower, 'dual')}
              />
              <span>Multiple / Redundant Power (Dual, Quad, etc.)</span>
            </label>
            <label className="filter-label">
              <input 
                type="checkbox" 
                className="filter-checkbox" 
                checked={selectedPower.includes('single')}
                onChange={() => toggleFilter(selectedPower, setSelectedPower, 'single')}
              />
              <span>Single Power / Adapter</span>
            </label>
          </div>
        )}
      </div>

      {/* FORM FACTOR FILTER */}
      {formFactorsList.length > 0 && (
        <div className="filter-section">
          <div className="filter-section-title collapsible-header" onClick={() => setIsFormFactorExpanded(!isFormFactorExpanded)}>
            <span>Form Factor</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              {selectedFormFactors.length > 0 && (
                <button className="clear-all-btn" onClick={(e) => { e.stopPropagation(); setSelectedFormFactors([]); }}>Clear</button>
              )}
              {isFormFactorExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
          </div>
          {isFormFactorExpanded && (
            <div className="filter-checkbox-list">
              {formFactorsList.map(form => (
                <label key={form} className="filter-label">
                  <input 
                    type="checkbox" 
                    className="filter-checkbox" 
                    checked={selectedFormFactors.includes(form)}
                    onChange={() => toggleFilter(selectedFormFactors, setSelectedFormFactors, form)}
                  />
                  <span>{form}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Reset All */}
      <button 
        className="clear-all-btn" 
        style={{ width: '100%', padding: '0.5rem', border: '1px solid var(--border-color)', borderRadius: '6px', marginTop: '1rem', background: 'transparent' }}
        onClick={clearFilters}
      >
        Reset All Filters
      </button>
    </aside>
  );
}
