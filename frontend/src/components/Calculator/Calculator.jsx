/**
 * Calculator Main Component - Simple Form Style
 * Purple Engineering - Pressure Drop Calculator
 */

import React, { useState, useEffect } from 'react';
import calculatorService from '../../services/calculatorService';
import Card from '../Common/Card';
import Button from '../Common/Button';
import Select from '../Common/Select';
import SearchableSelect from '../Common/SearchableSelect';
import Input from '../Common/Input';
import Loading from '../Common/Loading';
import { validatePositiveNumber } from '../../utils/validation';
import { formatPressureDrop } from '../../utils/formatters';

const Calculator = () => {
  // Data states
  const [strainerTypes, setStrainerTypes] = useState([]);
  const [strainers, setStrainers] = useState([]);
  const [strainerSizes, setStrainerSizes] = useState([]);
  const [screenTypes, setScreenTypes] = useState([]);
  
  // Selection states
  const [selectedType, setSelectedType] = useState('');
  const [selectedStrainer, setSelectedStrainer] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedScreen, setSelectedScreen] = useState('');
  const [flowRate, setFlowRate] = useState('');
  const [flowRateUnit, setFlowRateUnit] = useState('gpm');
  const [specificGravity, setSpecificGravity] = useState('1.0');
  
  // Result states
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [calculating, setCalculating] = useState(false);
  const [error, setError] = useState('');
  
  // Flow coefficient and correction factor (read-only display)
  const [flowCoefficient, setFlowCoefficient] = useState('');
  const [correctionFactor, setCorrectionFactor] = useState('');

  // Load data on mount
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [typesRes, screensRes] = await Promise.all([
        calculatorService.getStrainerTypes(),
        calculatorService.getScreenTypes(),
      ]);
      
      if (typesRes.success) setStrainerTypes(typesRes.data);
      if (screensRes.success) setScreenTypes(screensRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
    setLoading(false);
  };

  const handleTypeSelect = async (typeId) => {
    setSelectedType(typeId);
    setSelectedStrainer('');
    setSelectedSize('');
    setFlowCoefficient('');
    setStrainerSizes([]);
    
    if (!typeId) {
      setStrainers([]);
      return;
    }
    
    try {
      const response = await calculatorService.getStrainersByType(typeId);
      if (response.success) {
        setStrainers(response.data);
      }
    } catch (error) {
      console.error('Error loading strainers:', error);
    }
  };

  const handleStrainerSelect = async (strainerId) => {
    setSelectedStrainer(strainerId);
    setSelectedSize('');
    setFlowCoefficient('');
    
    if (!strainerId) {
      setStrainerSizes([]);
      return;
    }
    
    try {
      const response = await calculatorService.getStrainerSizes(strainerId);
      if (response.success) {
        setStrainerSizes(response.data);
      }
    } catch (error) {
      console.error('Error loading strainer sizes:', error);
    }
  };

  const handleSizeSelect = (sizeId) => {
    setSelectedSize(sizeId);
    const size = strainerSizes.find(s => s.id === parseInt(sizeId));
    if (size) {
      setFlowCoefficient(size.flow_coefficient);
    } else {
      setFlowCoefficient('');
    }
  };

  const handleScreenSelect = (screenId) => {
    setSelectedScreen(screenId);
    const screen = screenTypes.find(s => s.id === parseInt(screenId));
    if (screen) {
      setCorrectionFactor(screen.correction_factor);
    } else {
      setCorrectionFactor('');
    }
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!selectedType || !selectedStrainer || !selectedSize || !selectedScreen || !flowRate) {
      setError('Please fill in all required fields');
      return;
    }
    
    const flowError = validatePositiveNumber(flowRate, 'Flow rate');
    if (flowError) {
      setError(flowError);
      return;
    }
    
    const sgError = validatePositiveNumber(specificGravity, 'Specific gravity');
    if (sgError) {
      setError(sgError);
      return;
    }

    setError('');
    setCalculating(true);

    try {
      const response = await calculatorService.calculate({
        strainer_size_id: selectedSize,
        screen_type_id: selectedScreen,
        flow_rate: parseFloat(flowRate),
        flow_rate_unit: flowRateUnit,
        specific_gravity: parseFloat(specificGravity),
      });

      if (response.success) {
        setResult(response);
      }
    } catch (error) {
      setError('Error calculating pressure drop. Please try again.');
      console.error('Calculation error:', error);
    }

    setCalculating(false);
  };

  const handleReset = () => {
    setSelectedType('');
    setSelectedStrainer('');
    setSelectedSize('');
    setSelectedScreen('');
    setFlowRate('');
    setFlowRateUnit('gpm');
    setSpecificGravity('1.0');
    setFlowCoefficient('');
    setCorrectionFactor('');
    setResult(null);
    setError('');
    setStrainers([]);
    setStrainerSizes([]);
  };

  if (loading) {
    return <Loading text="Loading calculator..." />;
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">Pressure Drop Calculator</h2>
        <p className="text-gray-600 text-lg">Calculate pressure drops for strainers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form - Left Side (2 columns) */}
        <div className="lg:col-span-2">
          <Card title="Calculator Input">
            <form onSubmit={handleCalculate}>
              <div className="space-y-4">
                {/* Strainer Type */}
                <Select
                  label="Strainer Type"
                  name="type"
                  value={selectedType}
                  onChange={(e) => handleTypeSelect(e.target.value)}
                  options={strainerTypes.map(t => ({ value: t.id, label: t.name }))}
                  placeholder="Select strainer type"
                  required
                />

                {/* Strainer Model */}
                <SearchableSelect
                  label="Strainer Model"
                  name="strainer"
                  value={selectedStrainer}
                  onChange={(e) => handleStrainerSelect(e.target.value)}
                  options={strainers.map(s => ({ value: s.id, label: `${s.model} - ${s.description}` }))}
                  placeholder={selectedType ? "Search or select strainer model..." : "Select type first"}
                  required
                  disabled={!selectedType}
                />

                {/* Strainer Size */}
                <Select
                  label="Strainer Size"
                  name="size"
                  value={selectedSize}
                  onChange={(e) => handleSizeSelect(e.target.value)}
                  options={strainerSizes.map(s => ({ value: s.id, label: s.size }))}
                  placeholder={selectedStrainer ? "Select size" : "Select model first"}
                  required
                  disabled={!selectedStrainer}
                />

                {/* Flow Coefficient Display */}
                {flowCoefficient && (
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Flow Coefficient (Cv):</span>{' '}
                      <span className="text-purple-600 font-bold text-lg">{flowCoefficient}</span>
                    </p>
                  </div>
                )}

                {/* Flow Rate */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <Input
                      label="Flow Rate"
                      type="number"
                      name="flowRate"
                      value={flowRate}
                      onChange={(e) => setFlowRate(e.target.value)}
                      placeholder="Enter flow rate"
                      step="0.01"
                      required
                    />
                  </div>
                  <div>
                    <Select
                      label="Unit"
                      name="flowRateUnit"
                      value={flowRateUnit}
                      onChange={(e) => setFlowRateUnit(e.target.value)}
                      options={[
                        { value: 'gpm', label: 'GPM' },
                        { value: 'lpm', label: 'LPM' },
                      ]}
                    />
                  </div>
                </div>

                {/* Screen Type */}
                <Select
                  label="Screen Type"
                  name="screen"
                  value={selectedScreen}
                  onChange={(e) => handleScreenSelect(e.target.value)}
                  options={screenTypes.map(s => ({ 
                    value: s.id, 
                    label: `${s.name} (${s.mesh_number} mesh - ${s.micron_rating}μm)` 
                  }))}
                  placeholder="Select screen type"
                  required
                />

                {/* Correction Factor Display */}
                {correctionFactor && (
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold">Correction Factor (Cr):</span>{' '}
                      <span className="text-purple-600 font-bold text-lg">{correctionFactor}</span>
                    </p>
                  </div>
                )}

                {/* Specific Gravity */}
                <Input
                  label="Specific Gravity (optional)"
                  type="number"
                  name="specificGravity"
                  value={specificGravity}
                  onChange={(e) => setSpecificGravity(e.target.value)}
                  step="0.0001"
                  placeholder="1.0"
                />
                <p className="text-xs text-gray-500 -mt-2">Default is 1.0 for water</p>

                {/* Error Display */}
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm font-medium">{error}</p>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex space-x-3 pt-4">
                  <Button 
                    type="submit" 
                    loading={calculating}
                    className="flex-1"
                  >
                    {calculating ? 'Calculating...' : 'Calculate'}
                  </Button>
                  <Button 
                    type="button"
                    variant="secondary" 
                    onClick={handleReset}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </form>
          </Card>
        </div>

        {/* Result Display - Right Side (1 column) */}
        <div className="lg:col-span-1">
          <Card title="Result" className="sticky top-4">
            {!result ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🧮</div>
                <p className="text-gray-500">Enter values and click Calculate to see pressure drop results</p>
              </div>
            ) : (
              <div>
                {/* Pressure Drop Value */}
                <div className="text-center mb-6">
                  <p className="text-gray-600 text-sm mb-2">Pressure Drop</p>
                  <div className="text-5xl font-bold text-purple-600 mb-1">
                    {formatPressureDrop(result.pressure_drop)}
                  </div>
                  <p className="text-lg text-gray-700 font-semibold">{result.pressure_unit}</p>
                </div>

                {/* Critical Warning */}
                {result.is_critical && (
                  <div className="mb-4 p-3 bg-red-50 border-2 border-red-300 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <svg className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <div>
                        <p className="text-red-700 font-bold text-sm">Critical Threshold Exceeded</p>
                        <p className="text-red-600 text-xs mt-1">
                          Exceeds {result.critical_threshold} {result.pressure_unit} limit
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Calculation Details */}
                <div className="border-t pt-4">
                  <h4 className="font-bold text-gray-900 mb-3 text-sm">Calculation Details</h4>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Strainer:</span>
                      <span className="font-semibold">{result.calculation_details.strainer_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Size:</span>
                      <span className="font-semibold text-xs">{result.calculation_details.strainer_size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Screen:</span>
                      <span className="font-semibold text-xs">{result.calculation_details.screen_type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Flow Rate:</span>
                      <span className="font-semibold">{result.calculation_details.flow_rate} {result.calculation_details.flow_rate_unit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cv:</span>
                      <span className="font-semibold">{result.calculation_details.flow_coefficient}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cr:</span>
                      <span className="font-semibold">{result.calculation_details.correction_factor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">SG:</span>
                      <span className="font-semibold">{result.calculation_details.specific_gravity}</span>
                    </div>
                  </div>
                </div>

                {/* Timestamp - visible only in print */}
                <div className="print-timestamp hidden print:block text-right text-xs text-gray-500 italic mt-4 pt-2 border-t border-gray-200">
                  Report Generated: {new Date().toLocaleString('en-AU', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-2">
                  <Button 
                    variant="secondary" 
                    onClick={handleReset}
                    size="sm"
                    className="w-full"
                  >
                    New Calculation
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => window.print()}
                    size="sm"
                    className="w-full"
                  >
                    Print Results
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
