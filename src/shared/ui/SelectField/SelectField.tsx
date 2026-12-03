import { forwardRef, useState, type SelectHTMLAttributes } from 'react'
import styles from './SelectField.module.css'

type SelectOption = {
  value: string
  label: string
}

type SelectFieldProps = {
  id: string
  label: string
  options: SelectOption[]
  error?: string
  required?: boolean
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'value' | 'defaultValue'>

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { id, label, options, error, required = false, onChange, onFocus, onBlur, ...props },
  ref,
) {
  const [focused, setFocused] = useState(false)
  const [current, setCurrent] = useState('')
  const raised = focused || current.length > 0

  return (
    <div className={styles.field}>
      <div className={`${styles.control} ${raised ? styles.raised : ''} ${error ? styles.invalid : ''}`}>
        <select
          {...props}
          ref={ref}
          id={id}
          className={styles.select}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          onChange={(event) => {
            setCurrent(event.target.value)
            onChange?.(event)
          }}
          onFocus={(event) => {
            setFocused(true)
            onFocus?.(event)
          }}
          onBlur={(event) => {
            setFocused(false)
            setCurrent(event.target.value)
            onBlur?.(event)
          }}
        >
          <option value="" />
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
    </div>
  )
})
