"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface FormFieldProps {
  label: string
  name: string
  error?: string
  required?: boolean
  description?: string
  className?: string
  children?: React.ReactNode
}

export function FormField({
  label,
  name,
  error,
  required,
  description,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={name} className={cn(error && "text-red-500")}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      {children}
      {description && !error && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  description?: string
}

export const FormInput = React.forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, error, description, required, className, ...props }, ref) => {
    return (
      <FormField
        label={label}
        name={props.name || props.id || ""}
        error={error}
        required={required}
        description={description}
      >
        <Input
          ref={ref}
          className={cn(error && "border-red-500 focus-visible:ring-red-500", className)}
          {...props}
        />
      </FormField>
    )
  }
)
FormInput.displayName = "FormInput"

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  error?: string
  description?: string
}

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ label, error, description, required, className, ...props }, ref) => {
    return (
      <FormField
        label={label}
        name={props.name || props.id || ""}
        error={error}
        required={required}
        description={description}
      >
        <Textarea
          ref={ref}
          className={cn(error && "border-red-500 focus-visible:ring-red-500", className)}
          {...props}
        />
      </FormField>
    )
  }
)
FormTextarea.displayName = "FormTextarea"

interface FormSelectProps {
  label: string
  name: string
  value?: string
  onValueChange?: (value: string) => void
  error?: string
  description?: string
  required?: boolean
  placeholder?: string
  children: React.ReactNode
  className?: string
}

export function FormSelect({
  label,
  name,
  error,
  description,
  required,
  children,
  className,
}: FormSelectProps) {
  return (
    <FormField
      label={label}
      name={name}
      error={error}
      required={required}
      description={description}
      className={className}
    >
      {children}
    </FormField>
  )
}
