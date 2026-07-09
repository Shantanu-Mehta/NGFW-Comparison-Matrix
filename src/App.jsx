import React, { useState, useMemo, useEffect } from 'react';
import { Shield, ArrowLeftRight, X, HelpCircle } from 'lucide-react';
import rawData from './data.json';

// Import local components and helper utilities
import { 
  cleanData,
  parseThroughputToMbps,
  parseSessionsToNumeric,
  parseStorageToGB,
  getSessionRangeLabel,
  getThroughputRangeLabel,
  getThreatProtectionRangeLabel,
  getIPsecVPNRangeLabel,
  getIPSRangeLabel,
  getNewSessionsRangeLabel,
  getLocalStorageRangeLabel,
  getPowerRedundancy,
  displayCompanyName
} from './utils/helpers';

import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import ComparisonModal from './components/ComparisonModal';

function App() {
  const [selectedCompany, setSelectedCompany] = useState(() => {
    return localStorage.getItem('compare_hub_company') || 'all';
  });
  const [searchQuery, setSearchQuery] = useState(() => {
    return localStorage.getItem('compare_hub_search_query') || '';
  });
  
  // Clean raw data from Sheet1
  const allItems = useMemo(() => {
    if (!rawData || !rawData.Sheet1) return [];
    return cleanData(rawData.Sheet1);
  }, []);

  // Dynamically find all unique companies from 'So No'
  const companiesList = useMemo(() => {
    const list = allItems.map(item => item['So No']).filter(Boolean);
    return [...new Set(list)];
  }, [allItems]);

  // Determine current active subset of items (All items or single company filtered)
  const currentSourceItems = useMemo(() => {
    if (selectedCompany === 'all') return allItems;
    return allItems.filter(item => item['So No'] === selectedCompany);
  }, [allItems, selectedCompany]);

  // Comparison State
  const [comparedItems, setComparedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_compared');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  // --- FILTER STATES ---
  const [selectedCategories, setSelectedCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_categories');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedFormFactors, setSelectedFormFactors] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_form_factors');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedThroughputs, setSelectedThroughputs] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_throughputs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedPower, setSelectedPower] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_power');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedSessions, setSelectedSessions] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_sessions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedThreatProtection, setSelectedThreatProtection] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_threat_protection');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedIPsecVPN, setSelectedIPsecVPN] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_ipsec_vpn');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedIPS, setSelectedIPS] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_ips');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedNewSessions, setSelectedNewSessions] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_new_sessions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [selectedLocalStorage, setSelectedLocalStorage] = useState(() => {
    try {
      const saved = localStorage.getItem('compare_hub_local_storage');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // --- LOCAL STORAGE SYNC EFFECTS ---
  useEffect(() => {
    localStorage.setItem('compare_hub_company', selectedCompany);
  }, [selectedCompany]);

  useEffect(() => {
    localStorage.setItem('compare_hub_search_query', searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    localStorage.setItem('compare_hub_compared', JSON.stringify(comparedItems));
  }, [comparedItems]);

  useEffect(() => {
    localStorage.setItem('compare_hub_categories', JSON.stringify(selectedCategories));
  }, [selectedCategories]);

  useEffect(() => {
    localStorage.setItem('compare_hub_form_factors', JSON.stringify(selectedFormFactors));
  }, [selectedFormFactors]);

  useEffect(() => {
    localStorage.setItem('compare_hub_throughputs', JSON.stringify(selectedThroughputs));
  }, [selectedThroughputs]);

  useEffect(() => {
    localStorage.setItem('compare_hub_power', JSON.stringify(selectedPower));
  }, [selectedPower]);

  useEffect(() => {
    localStorage.setItem('compare_hub_sessions', JSON.stringify(selectedSessions));
  }, [selectedSessions]);

  useEffect(() => {
    localStorage.setItem('compare_hub_threat_protection', JSON.stringify(selectedThreatProtection));
  }, [selectedThreatProtection]);

  useEffect(() => {
    localStorage.setItem('compare_hub_ipsec_vpn', JSON.stringify(selectedIPsecVPN));
  }, [selectedIPsecVPN]);

  useEffect(() => {
    localStorage.setItem('compare_hub_ips', JSON.stringify(selectedIPS));
  }, [selectedIPS]);

  useEffect(() => {
    localStorage.setItem('compare_hub_new_sessions', JSON.stringify(selectedNewSessions));
  }, [selectedNewSessions]);

  useEffect(() => {
    localStorage.setItem('compare_hub_local_storage', JSON.stringify(selectedLocalStorage));
  }, [selectedLocalStorage]);

  // Reset filters when changing company selection
  const handleCompanyChange = (company) => {
    setSelectedCompany(company);
    setSearchQuery('');
    setComparedItems([]);
    
    // Reset filters
    setSelectedCategories([]);
    setSelectedFormFactors([]);
    setSelectedThroughputs([]);
    setSelectedPower([]);
    setSelectedSessions([]);
    setSelectedThreatProtection([]);
    setSelectedIPsecVPN([]);
    setSelectedIPS([]);
    setSelectedNewSessions([]);
    setSelectedLocalStorage([]);
  };

  // Get unique categories and form factors for filters based on active items context
  const categoriesList = useMemo(() => {
    const cats = currentSourceItems.map(item => item['Standard Deployment Category']).filter(Boolean);
    return [...new Set(cats)].sort();
  }, [currentSourceItems]);

  const formFactorsList = useMemo(() => {
    const forms = currentSourceItems.map(item => item['Form Factor']).filter(Boolean);
    return [...new Set(forms)].sort();
  }, [currentSourceItems]);

  // Handle Multi-Select filter toggles
  const toggleFilter = (list, setList, value) => {
    if (list.includes(value)) {
      setList(list.filter(item => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedFormFactors([]);
    setSelectedThroughputs([]);
    setSelectedPower([]);
    setSelectedSessions([]);
    setSelectedThreatProtection([]);
    setSelectedIPsecVPN([]);
    setSelectedIPS([]);
    setSelectedNewSessions([]);
    setSelectedLocalStorage([]);
    setSearchQuery('');
  };

  // Filtered items list
  const filteredItems = useMemo(() => {
    return currentSourceItems.filter(item => {
      // 1. Search query: Matches Product name, category, form factor, interfaces, throughput specs, session capacity, local storage, brand, or power specs
      const matchesSearch = 
        searchQuery === '' || 
        String(item.Product).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Standard Deployment Category']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Form Factor']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item.Interfaces).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Firewall Throughput']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Threat Protection']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['IPsec VPN Throughput']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['IPS Throughput']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Concurrent Sessions']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['New Sessions/Sec']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Local Storage']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['So No']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        displayCompanyName(item['So No']).toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item['Power Supplies']).toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Deployment Category filter
      const matchesCategory = 
        selectedCategories.length === 0 || 
        selectedCategories.includes(item['Standard Deployment Category']);

      // 3. Form Factor filter
      const matchesForm = 
        selectedFormFactors.length === 0 || 
        selectedFormFactors.includes(item['Form Factor']);

      // 4. Firewall Throughput filter
      const tpValue = parseThroughputToMbps(item['Firewall Throughput']);
      const range = getThroughputRangeLabel(tpValue);
      const matchesThroughput = 
        selectedThroughputs.length === 0 || 
        selectedThroughputs.includes(range);

      // 5. Power Redundancy filter
      const powerType = getPowerRedundancy(item['Power Supplies']);
      const matchesPower = 
        selectedPower.length === 0 || 
        selectedPower.includes(powerType);

      // 6. Session Capacity filter
      const sessionCount = parseSessionsToNumeric(item['Concurrent Sessions']);
      const sessionRange = getSessionRangeLabel(sessionCount);
      const matchesSessions = 
        selectedSessions.length === 0 || 
        selectedSessions.includes(sessionRange);

      // 7. Threat Protection filter
      const tpThreatVal = parseThroughputToMbps(item['Threat Protection']);
      const rangeThreat = getThreatProtectionRangeLabel(tpThreatVal);
      const matchesThreatProtection = 
        selectedThreatProtection.length === 0 || 
        selectedThreatProtection.includes(rangeThreat);

      // 8. IPsec VPN filter
      const tpIPsecVal = parseThroughputToMbps(item['IPsec VPN Throughput']);
      const rangeIPsec = getIPsecVPNRangeLabel(tpIPsecVal);
      const matchesIPsecVPN = 
        selectedIPsecVPN.length === 0 || 
        selectedIPsecVPN.includes(rangeIPsec);

      // 9. IPS filter
      const tpIPSVal = parseThroughputToMbps(item['IPS Throughput']);
      const rangeIPS = getIPSRangeLabel(tpIPSVal);
      const matchesIPS = 
        selectedIPS.length === 0 || 
        selectedIPS.includes(rangeIPS);

      // 10. New Sessions filter
      const newSessionVal = parseSessionsToNumeric(item['New Sessions/Sec']);
      const rangeNewSessions = getNewSessionsRangeLabel(newSessionVal);
      const matchesNewSessions = 
        selectedNewSessions.length === 0 || 
        selectedNewSessions.includes(rangeNewSessions);

      // 11. Local Storage filter
      const storageValGB = parseStorageToGB(item['Local Storage']);
      const rangeLocalStorage = getLocalStorageRangeLabel(storageValGB);
      const matchesLocalStorage = 
        selectedLocalStorage.length === 0 || 
        selectedLocalStorage.includes(rangeLocalStorage);

      return matchesSearch && 
             matchesCategory && 
             matchesForm && 
             matchesThroughput && 
             matchesPower && 
             matchesSessions && 
             matchesThreatProtection && 
             matchesIPsecVPN && 
             matchesIPS && 
             matchesNewSessions && 
             matchesLocalStorage;
    });
  }, [
    currentSourceItems, 
    searchQuery, 
    selectedCategories, 
    selectedFormFactors, 
    selectedThroughputs, 
    selectedPower, 
    selectedSessions, 
    selectedThreatProtection, 
    selectedIPsecVPN, 
    selectedIPS, 
    selectedNewSessions, 
    selectedLocalStorage
  ]);

  // Compare toggling
  const handleCompareToggle = (item) => {
    if (comparedItems.find(x => x.Product === item.Product)) {
      setComparedItems(comparedItems.filter(x => x.Product !== item.Product));
    } else {
      if (comparedItems.length >= 4) {
        alert('You can compare a maximum of 4 firewalls at a time.');
        return;
      }
      setComparedItems([...comparedItems, item]);
    }
  };

  const removeComparedItem = (productName) => {
    setComparedItems(comparedItems.filter(x => x.Product !== productName));
  };

  // Compile unique keys/attributes for comparison table dynamically
  const comparisonKeys = useMemo(() => {
    if (comparedItems.length === 0) return [];
    
    // Collect all unique keys present in the selected items (excluding metadata fields)
    const keys = new Set();
    comparedItems.forEach(item => {
      Object.keys(item).forEach(key => {
        if (
          key !== 'Product' && 
          key !== 'Standard Deployment Category' && 
          key !== 'So No' && 
          key !== 'S. No'
        ) {
          keys.add(key);
        }
      });
    });
    return Array.from(keys);
  }, [comparedItems]);

  return (
    <div className="app-container">
      {/* HEADER */}
      <header className="app-header">
        <div className="header-title-area">
          <Shield size={28} className="header-logo" />
          <div>
            <h1>Firewall Compare Hub</h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Advanced Selection & Benchmarking Dashboard</p>
          </div>
        </div>
        
        {/* Dynamic Vendor Badge Container */}
        <div className="vendor-badge-container">
          <button 
            className={`vendor-badge ${selectedCompany === 'all' ? 'active' : ''}`}
            onClick={() => handleCompanyChange('all')}
          >
            All Brands
          </button>
          {companiesList.map(company => (
            <button 
              key={company} 
              className={`vendor-badge ${selectedCompany === company ? 'active' : ''}`}
              onClick={() => handleCompanyChange(company)}
            >
              {displayCompanyName(company)}
            </button>
          ))}
        </div>
      </header>

      {/* WORKSPACE */}
      <div className="main-workspace">
        
        {/* MODULAR FILTER SIDEBAR */}
        <FilterSidebar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categoriesList={categoriesList}
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          formFactorsList={formFactorsList}
          selectedFormFactors={selectedFormFactors}
          setSelectedFormFactors={setSelectedFormFactors}
          selectedThroughputs={selectedThroughputs}
          setSelectedThroughputs={setSelectedThroughputs}
          selectedThreatProtection={selectedThreatProtection}
          setSelectedThreatProtection={setSelectedThreatProtection}
          selectedIPsecVPN={selectedIPsecVPN}
          setSelectedIPsecVPN={setSelectedIPsecVPN}
          selectedIPS={selectedIPS}
          setSelectedIPS={setSelectedIPS}
          selectedSessions={selectedSessions}
          setSelectedSessions={setSelectedSessions}
          selectedNewSessions={selectedNewSessions}
          setSelectedNewSessions={setSelectedNewSessions}
          selectedLocalStorage={selectedLocalStorage}
          setSelectedLocalStorage={setSelectedLocalStorage}
          selectedPower={selectedPower}
          setSelectedPower={setSelectedPower}
          toggleFilter={toggleFilter}
          clearFilters={clearFilters}
        />

        {/* CONTENT AREA */}
        <main className="content-area" style={{ padding: '2rem', flex: 1, overflowY: 'auto', height: 'calc(100vh - 70px)' }}>
          
          {/* RESULTS HEADER */}
          <div className="results-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>
              {selectedCompany === 'all' ? 'All Firewall Models' : `${displayCompanyName(selectedCompany)} Appliances`}
            </h2>
            <span className="results-count">
              Showing {filteredItems.length} items
            </span>
          </div>

          {/* GRID OF CARDS (MODULAR CARD COMPONENT) */}
          {filteredItems.length > 0 ? (
            <div className="cards-grid">
              {filteredItems.map(item => (
                <ProductCard
                  key={item.Product}
                  item={item}
                  isChecked={comparedItems.some(x => x.Product === item.Product)}
                  onCompareToggle={handleCompareToggle}
                  selectedCompany={selectedCompany}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <HelpCircle size={48} className="empty-state-icon" />
              <p>No appliances match your filter criteria.</p>
            </div>
          )}
        </main>
      </div>

      {/* FLOATING COMPARE BAR */}
      {comparedItems.length > 0 && (
        <div className="compare-floating-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowLeftRight size={18} style={{ color: 'var(--accent-blue)' }} />
            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>
              Compare ({comparedItems.length}/4)
            </span>
          </div>
          
          <div className="compare-items-list">
            {comparedItems.map(item => (
              <div className="compare-item-pill" key={item.Product}>
                <span>{item.Product}</span>
                <button className="compare-remove-btn" onClick={() => removeComparedItem(item.Product)}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="compare-btn" onClick={() => setShowComparisonModal(true)}>
              Compare Now
            </button>
            <button 
              className="clear-all-btn"
              style={{ color: 'var(--text-secondary)' }}
              onClick={() => setComparedItems([])}
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* MODULAR COMPARISON MODAL */}
      {showComparisonModal && (
        <ComparisonModal
          comparedItems={comparedItems}
          comparisonKeys={comparisonKeys}
          onClose={() => setShowComparisonModal(false)}
        />
      )}
    </div>
  );
}

export default App;
