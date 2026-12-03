import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../../shared/ui/Button/Button'
import { SelectField } from '../../../shared/ui/SelectField/SelectField'
import { TextField } from '../../../shared/ui/TextField/TextField'
import {
  apiTypeHints,
  passwordHint,
  standardAccessHelp,
  validateAccessType,
  validateAddress,
  validateApiTypes,
  validateEmail,
  validateFirstName,
  validateLastName,
  validateOrganizationName,
  validatePan,
  validatePassword,
  validatePasswordConfirmation,
  validatePhone,
  validateTerms,
  validateUsername,
  type SignupValues,
} from '../model/rules'
import styles from '../AuthForm.module.css'

function keepFormQuiet() {}

export function SignupForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignupValues>({
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      legalName: '',
      pan: '',
      address: '',
      phone: '',
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      passwordConfirmation: '',
      productionAccess: false,
      accessType: '',
      b2b: false,
      b2c: false,
      terms: false,
    },
  })

  const productionAccess = watch('productionAccess')
  const accessType = watch('accessType')

  useEffect(() => {
    if (!productionAccess || accessType !== 'standard') {
      setValue('b2b', false)
      setValue('b2c', false)
    }
  }, [accessType, productionAccess, setValue])

  return (
    <form className={styles.form} onSubmit={handleSubmit(keepFormQuiet)} noValidate>
      <fieldset className={styles.group}>
        <legend>Данные организации</legend>
        <TextField
          id="legal-name"
          label="Наименование организации"
          autoComplete="organization"
          required
          error={errors.legalName?.message}
          {...register('legalName', { validate: validateOrganizationName })}
        />
        <TextField
          id="pan"
          label="УНП"
          inputMode="numeric"
          required={productionAccess}
          error={errors.pan?.message}
          {...register('pan', { validate: validatePan, deps: ['productionAccess'] })}
        />
        <TextField
          id="address"
          label="Юридический адрес"
          autoComplete="street-address"
          required={productionAccess}
          error={errors.address?.message}
          {...register('address', { validate: validateAddress, deps: ['productionAccess'] })}
        />
        <TextField
          id="phone"
          label="Телефон"
          type="tel"
          autoComplete="tel"
          required
          error={errors.phone?.message}
          {...register('phone', { validate: validatePhone })}
        />
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Личные данные</legend>
        <TextField
          id="first-name"
          label="Имя"
          autoComplete="given-name"
          required
          error={errors.firstName?.message}
          {...register('firstName', { validate: validateFirstName })}
        />
        <TextField
          id="last-name"
          label="Фамилия"
          autoComplete="family-name"
          required
          error={errors.lastName?.message}
          {...register('lastName', { validate: validateLastName })}
        />
        <TextField
          id="username"
          label="Логин"
          autoComplete="username"
          required
          error={errors.username?.message}
          {...register('username', { validate: validateUsername })}
        />
        <TextField
          id="email"
          label="E-mail"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email', { validate: validateEmail })}
        />
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Пароль</legend>
        <TextField
          id="password"
          label="Пароль"
          type="password"
          autoComplete="new-password"
          required
          hint={passwordHint}
          error={errors.password?.message}
          {...register('password', { validate: validatePassword })}
        />
        <TextField
          id="password-confirmation"
          label="Подтвердите пароль"
          type="password"
          autoComplete="new-password"
          required
          error={errors.passwordConfirmation?.message}
          {...register('passwordConfirmation', {
            validate: validatePasswordConfirmation,
            deps: ['password'],
          })}
        />
      </fieldset>

      <label className={styles.check}>
        <input type="checkbox" {...register('productionAccess')} />
        <span>Подключить промышленный доступ</span>
      </label>

      {productionAccess ? (
        <div className={styles.access}>
          <SelectField
            id="access-type"
            label="Процедура получения доступа"
            required
            options={[{ value: 'standard', label: 'Стандартный доступ' }]}
            error={errors.accessType?.message}
            {...register('accessType', {
              validate: validateAccessType,
              deps: ['productionAccess'],
            })}
          />
          {accessType === 'standard' ? (
            <div className={styles.apiTypes}>
              <p className={styles.apiTitle}>Тип API</p>
              <label className={styles.check}>
                <input
                  type="checkbox"
                  {...register('b2b', {
                    validate: validateApiTypes,
                    deps: ['b2c', 'accessType', 'productionAccess'],
                  })}
                />
                <span>B2B</span>
                <span className={styles.info} title={apiTypeHints.b2b}>
                  i
                </span>
              </label>
              <label className={styles.check}>
                <input type="checkbox" {...register('b2c', { deps: ['b2b'] })} />
                <span>B2C</span>
                <span className={styles.soon}>Скоро будет доступно</span>
                <span className={styles.info} title={apiTypeHints.b2c}>
                  i
                </span>
              </label>
              {errors.b2b?.message ? <span className={styles.error}>{errors.b2b.message}</span> : null}
              <p className={styles.help}>{standardAccessHelp}</p>
            </div>
          ) : null}
        </div>
      ) : null}

      <label className={styles.check}>
        <input type="checkbox" {...register('terms', { validate: validateTerms })} />
        <span>Согласен с условиями предоставления доступа к АПИ</span>
      </label>
      {errors.terms?.message ? <span className={styles.error}>{errors.terms.message}</span> : null}

      <Button type="submit">
        {productionAccess ? 'Подключить промышленный доступ' : 'Создать аккаунт'}
      </Button>
    </form>
  )
}
