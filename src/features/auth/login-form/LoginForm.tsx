import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { Button } from '../../../shared/ui/Button/Button'
import { TextField } from '../../../shared/ui/TextField/TextField'
import {
  validateLoginPassword,
  validateLoginUsername,
  type LoginValues,
} from '../model/rules'
import styles from '../AuthForm.module.css'

function keepFormQuiet() {}

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { username: '', password: '' },
  })

  return (
    <form className={styles.form} onSubmit={handleSubmit(keepFormQuiet)} noValidate>
      <TextField
        id="login-username"
        label="Логин или E-Mail"
        autoComplete="username"
        required
        error={errors.username?.message}
        {...register('username', { validate: validateLoginUsername })}
      />
      <TextField
        id="login-password"
        label="Пароль"
        type="password"
        autoComplete="current-password"
        required
        error={errors.password?.message}
        {...register('password', { validate: validateLoginPassword })}
      />
      <Button type="submit">Войти</Button>
      <p className={styles.links}>
        <Link to="/password/new">Забыли пароль?</Link>
        <span aria-hidden="true"> | </span>
        <Link to="/signup">Зарегистрируйтесь</Link>
      </p>
    </form>
  )
}
