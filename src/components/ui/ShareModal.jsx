import React, { useState } from 'react'
import { X, Copy, Check, Share2 } from 'lucide-react'
import { Button } from './Button'
import { Card } from './Card'
import { cn } from '../../utils/cn'

export function ShareModal({ open, onOpenChange, calculation }) {
  const [copied, setCopied] = useState(false)

  if (!open || !calculation) return null

  const { inputs, results } = calculation

  // Generate shareable URL (in a real app, this would be saved to backend)
  const shareableData = encodeURIComponent(JSON.stringify({
    accountBalance: inputs.accountBalance,
    riskPercentage: inputs.riskPercentage,
    entryPrice: inputs.entryPrice,
    exitPrice: inputs.exitPrice,
    leverage: inputs.leverage,
    positionType: inputs.positionType
  }))
  
  const shareUrl = `${window.location.origin}${window.location.pathname}?calc=${shareableData}`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const formatCurrency = (value) => `$${value.toLocaleString()}`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <Card className="w-full max-w-md p-lg">
        <div className="flex items-center justify-between mb-lg">
          <h2 className="text-xl font-semibold text-text-primary flex items-center gap-sm">
            <Share2 size={20} className="text-accent" />
            Share Calculation
          </h2>
          <button
            onClick={() => onOpenChange(false)}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-lg">
          {/* Calculation Summary */}
          <div className="p-md bg-muted rounded-md">
            <h3 className="font-medium text-text-primary mb-sm">Trade Summary</h3>
            <div className="space-y-xs text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Position:</span>
                <span className="font-medium capitalize">{inputs.positionType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Entry Price:</span>
                <span className="font-medium">{formatCurrency(inputs.entryPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Position Size:</span>
                <span className="font-medium">{formatCurrency(results.positionSize)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Leverage:</span>
                <span className="font-medium">{inputs.leverage}x</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Liquidation:</span>
                <span className="font-medium text-destructive">
                  {formatCurrency(results.liquidationPrice)}
                </span>
              </div>
            </div>
          </div>

          {/* Share URL */}
          <div>
            <label className="text-sm font-medium text-text-primary block mb-sm">
              Shareable Link
            </label>
            <div className="flex gap-sm">
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 h-10 rounded-md border border-border bg-muted px-3 py-2 text-sm text-text-primary"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                className="flex items-center gap-sm"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-sm pt-md">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
            <Button 
              className="flex-1"
              onClick={copyToClipboard}
            >
              Copy Link
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}