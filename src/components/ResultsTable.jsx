import React from 'react'

export function ResultsTable({ results }) {
  const formatCurrency = (value) => `$${value.toLocaleString()}`
  const formatPercentage = (value) => `${value}%`

  const resultItems = [
    {
      label: "Position Size",
      value: formatCurrency(results.positionSize),
      description: "Total value of your position"
    },
    {
      label: "Notional Value", 
      value: formatCurrency(results.notionalValue),
      description: "Leveraged position value"
    },
    {
      label: "Margin Required",
      value: formatCurrency(results.marginRequired),
      description: "Capital needed to open position"
    },
    {
      label: "Liquidation Price",
      value: formatCurrency(results.liquidationPrice),
      description: "Price at which position will be closed",
      highlight: true
    },
    {
      label: "Potential P&L",
      value: formatCurrency(Math.abs(results.potentialPnL)),
      description: results.potentialPnL >= 0 ? "Potential profit" : "Potential loss",
      isProfit: results.potentialPnL >= 0
    }
  ]

  return (
    <div className="space-y-md">
      {resultItems.map((item, index) => (
        <div 
          key={index}
          className={`flex items-center justify-between p-md rounded-md transition-colors ${
            item.highlight 
              ? 'bg-red-50 border border-red-200' 
              : 'bg-muted hover:bg-muted/80'
          }`}
        >
          <div className="flex-1">
            <div className="font-medium text-text-primary">{item.label}</div>
            <div className="text-sm text-text-secondary">{item.description}</div>
          </div>
          <div className={`text-lg font-semibold ${
            item.highlight ? 'text-destructive' :
            item.isProfit === true ? 'text-accent' :
            item.isProfit === false ? 'text-destructive' :
            'text-text-primary'
          }`}>
            {item.isProfit === false ? '-' : ''}{item.value}
          </div>
        </div>
      ))}
    </div>
  )
}