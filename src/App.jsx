import React, { useState, useEffect } from 'react'
import { Calculator, Share2, TrendingUp, Shield, DollarSign, AlertTriangle } from 'lucide-react'
import { Card } from './components/ui/Card'
import { Button } from './components/ui/Button'
import { InputNumber } from './components/ui/InputNumber'
import { SelectDropdown } from './components/ui/SelectDropdown'
import { ShareModal } from './components/ui/ShareModal'
import { ResultsTable } from './components/ResultsTable'
import { calculateTradeMetrics } from './utils/calculations'

function App() {
  const [inputs, setInputs] = useState({
    accountBalance: 10000,
    riskPercentage: 2,
    entryPrice: 50000,
    exitPrice: 48000,
    leverage: 10,
    positionType: 'long'
  })

  const [results, setResults] = useState(null)
  const [showShareModal, setShowShareModal] = useState(false)
  const [errors, setErrors] = useState({})

  // Calculate results whenever inputs change
  useEffect(() => {
    try {
      const calculatedResults = calculateTradeMetrics(inputs)
      setResults(calculatedResults)
      setErrors({})
    } catch (error) {
      setErrors({ calculation: error.message })
      setResults(null)
    }
  }, [inputs])

  const updateInput = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const validateInput = (field, value) => {
    const newErrors = { ...errors }
    
    if (field === 'accountBalance' && value <= 0) {
      newErrors[field] = 'Account balance must be positive'
    } else if (field === 'riskPercentage' && (value <= 0 || value > 100)) {
      newErrors[field] = 'Risk percentage must be between 0-100%'
    } else if (field === 'entryPrice' && value <= 0) {
      newErrors[field] = 'Entry price must be positive'
    } else if (field === 'exitPrice' && value <= 0) {
      newErrors[field] = 'Exit price must be positive'
    } else if (field === 'leverage' && (value < 1 || value > 200)) {
      newErrors[field] = 'Leverage must be between 1-200x'
    } else {
      delete newErrors[field]
    }
    
    setErrors(newErrors)
  }

  const handleInputChange = (field, value) => {
    updateInput(field, value)
    validateInput(field, value)
  }

  const positionTypeOptions = [
    { value: 'long', label: 'Long Position' },
    { value: 'short', label: 'Short Position' }
  ]

  const leverageOptions = [
    { value: 1, label: '1x' },
    { value: 2, label: '2x' },
    { value: 5, label: '5x' },
    { value: 10, label: '10x' },
    { value: 20, label: '20x' },
    { value: 50, label: '50x' },
    { value: 100, label: '100x' }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-surface">
        <div className="max-w-4xl mx-auto px-4 py-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-md">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white">
                <Calculator size={20} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary">Leverage Calc</h1>
                <p className="text-sm text-text-secondary">Calculate your optimal trade size and liquidation point</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => setShowShareModal(true)}
              disabled={!results}
              className="flex items-center gap-sm"
            >
              <Share2 size={16} />
              Share
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
          {/* Input Panel */}
          <div className="space-y-lg">
            <Card className="p-lg">
              <h2 className="text-xl font-semibold text-text-primary mb-lg flex items-center gap-sm">
                <DollarSign size={20} className="text-accent" />
                Trade Parameters
              </h2>
              
              <div className="space-y-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                  <InputNumber
                    label="Account Balance ($)"
                    value={inputs.accountBalance}
                    onChange={(value) => handleInputChange('accountBalance', value)}
                    error={errors.accountBalance}
                    placeholder="10,000"
                    min={0}
                  />
                  
                  <InputNumber
                    label="Risk per Trade (%)"
                    value={inputs.riskPercentage}
                    onChange={(value) => handleInputChange('riskPercentage', value)}
                    error={errors.riskPercentage}
                    placeholder="2"
                    min={0}
                    max={100}
                    step={0.1}
                  />
                </div>

                <SelectDropdown
                  label="Position Type"
                  value={inputs.positionType}
                  onValueChange={(value) => updateInput('positionType', value)}
                  options={positionTypeOptions}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
                  <InputNumber
                    label="Entry Price ($)"
                    value={inputs.entryPrice}
                    onChange={(value) => handleInputChange('entryPrice', value)}
                    error={errors.entryPrice}
                    placeholder="50,000"
                    min={0}
                    step={0.01}
                  />
                  
                  <InputNumber
                    label={`${inputs.positionType === 'long' ? 'Stop Loss' : 'Take Profit'} ($)`}
                    value={inputs.exitPrice}
                    onChange={(value) => handleInputChange('exitPrice', value)}
                    error={errors.exitPrice}
                    placeholder="48,000"
                    min={0}
                    step={0.01}
                  />
                </div>

                <SelectDropdown
                  label="Leverage"
                  value={inputs.leverage}
                  onValueChange={(value) => updateInput('leverage', value)}
                  options={leverageOptions}
                />
              </div>
            </Card>

            {/* Risk Warning */}
            <Card className="p-lg border-l-4 border-l-destructive bg-red-50">
              <div className="flex items-start gap-md">
                <AlertTriangle size={20} className="text-destructive mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-text-primary mb-sm">Risk Warning</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Leveraged trading involves substantial risk and may result in the loss of your invested capital. 
                    Only trade with money you can afford to lose and ensure you understand the risks.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="space-y-lg">
            <Card className="p-lg">
              <h2 className="text-xl font-semibold text-text-primary mb-lg flex items-center gap-sm">
                <TrendingUp size={20} className="text-accent" />
                Calculation Results
              </h2>
              
              {errors.calculation ? (
                <div className="text-center py-xl">
                  <AlertTriangle size={48} className="text-destructive mx-auto mb-md" />
                  <p className="text-destructive font-medium">{errors.calculation}</p>
                </div>
              ) : results ? (
                <ResultsTable results={results} />
              ) : (
                <div className="text-center py-xl">
                  <Calculator size={48} className="text-text-secondary mx-auto mb-md" />
                  <p className="text-text-secondary">Enter your trade parameters to see results</p>
                </div>
              )}
            </Card>

            {results && (
              <Card className="p-lg">
                <h3 className="font-semibold text-text-primary mb-md flex items-center gap-sm">
                  <Shield size={18} className="text-accent" />
                  Risk Analysis
                </h3>
                <div className="space-y-sm text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Risk Amount:</span>
                    <span className="font-medium">${results.riskAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Risk/Reward Ratio:</span>
                    <span className="font-medium">1:{results.riskRewardRatio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Distance to Liquidation:</span>
                    <span className={`font-medium ${results.liquidationDistance < 5 ? 'text-destructive' : 'text-accent'}`}>
                      {results.liquidationDistance}%
                    </span>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Share Modal */}
      <ShareModal
        open={showShareModal}
        onOpenChange={setShowShareModal}
        calculation={{ inputs, results }}
      />
    </div>
  )
}

export default App