import React from 'react'
import { cn } from '../../utils/cn'

export function InputNumber({ 
  label, 
  value, 
  onChange, 
  error, 
  placeholder,
  className,
  ...props 
}) {
  const handleChange = (e) => {
    const numValue = parseFloat(e.target.value)
    onChange(isNaN(numValue) ? 0 : numValue)
  }

  return (
    <div className="space-y-sm">
      {label && (
        <label className="text-sm font-medium text-text-primary block">
          {label}
        </label>
      )}
      <input
        type="number"
        value={value || ''}
        onChange={handleChange}
        placeholder={placeholder}
        className={cn(
          "flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-destructive focus:ring-destructive",
          className
        )}
        {...props}
      />
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}