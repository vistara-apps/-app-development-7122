import React, { useState } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { cn } from '../../utils/cn'

export function SelectDropdown({ 
  label, 
  value, 
  onValueChange, 
  options, 
  placeholder = "Select...",
  className 
}) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedOption = options.find(option => option.value === value)

  const handleSelect = (optionValue) => {
    onValueChange(optionValue)
    setIsOpen(false)
  }

  return (
    <div className="space-y-sm">
      {label && (
        <label className="text-sm font-medium text-text-primary block">
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "flex h-10 w-full items-center justify-between rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2",
            className
          )}
        >
          <span className={selectedOption ? "text-text-primary" : "text-text-secondary"}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </button>
        
        {isOpen && (
          <div className="absolute top-full mt-1 w-full z-50 rounded-md border border-border bg-surface shadow-lg animate-fade-in">
            <div className="p-1">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    "relative flex w-full cursor-pointer select-none items-center rounded-sm px-2 py-1.5 text-sm text-text-primary hover:bg-muted focus:bg-muted focus:outline-none",
                    option.value === value && "bg-accent text-white"
                  )}
                >
                  <span>{option.label}</span>
                  {option.value === value && (
                    <Check className="ml-auto h-4 w-4" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}