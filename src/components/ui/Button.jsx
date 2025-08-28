import React from 'react'
import { cn } from '../../utils/cn'

const buttonVariants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:shadow-focus-ring",
  secondary: "bg-muted text-text-primary hover:bg-muted/80",
  destructive: "bg-destructive text-white hover:bg-destructive/90",
  outline: "border border-border bg-surface hover:bg-muted text-text-primary",
  ghost: "hover:bg-muted text-text-primary",
  link: "text-primary underline-offset-4 hover:underline"
}

const buttonSizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-8 text-base"
}

export function Button({ 
  className, 
  variant = "primary", 
  size = "md", 
  children, 
  disabled,
  ...props 
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        buttonVariants[variant],
        buttonSizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}