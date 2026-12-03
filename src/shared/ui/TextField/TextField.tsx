import { forwardRef, useState, type InputHTMLAttributes } from 'react'
import styles from './TextField.module.css'

type TextFieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { id, label, error, hint, required = false, className, onChange, onFocus, onBlur, ...props },
  ref,
) {
  const [focused, setFocused] = useState(false)
  const [filled, setFilled] = useState(Boolean(props.defaultValue || props.value))
  const describedBy = [error ? `${id}-error` : '', hint ? `${id}-hint` : '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`${styles.field} ${className ?? ''}`}>
      <div className={`${styles.control} ${focused || filled ? styles.raised : ''} ${error ? styles.invalid : ''}`}>
        <input
          {...props}
          ref={ref}
          id={id}
          className={styles.input}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          onChange={(event) => {
            setFilled(event.target.value.length > 0)
            onChange?.(event)
          }}
          onFocus={(event) => {
            setFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setFocused(false)
            setFilled(event.target.value.length > 0)
            onBlur?.(event)
          }}
        />
        <label className={styles.label} htmlFor={id}>
          {label}
          {required ? <abbr title="обязательное поле">*</abbr> : null}
        </label>
      </div>
      {error ? (
        <span className={styles.error} id={`${id}-error`}>
          {error}
        </span>
      ) : null}
      {hint ? (
        <span className={styles.hint} id={`${id}-hint`}>
          {hint}
        </span>
      ) : null}
    </div>
  )
})
