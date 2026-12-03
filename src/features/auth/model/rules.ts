const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/

const PASSWORD_SPECIAL = /[~!@#$%^&*()\-=+_{}[\]«»"'№;:?\\|\/.,<>]/

export type SignupValues = {
  legalName: string
  pan: string
  address: string
  phone: string
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
  passwordConfirmation: string
  productionAccess: boolean
  accessType: string
  b2b: boolean
  b2c: boolean
  terms: boolean
}

export type LoginValues = {
  username: string
  password: string
}

export function validateLoginUsername(value: string) {
  return value ? true : 'Введите логин или E-Mail'
}

export function validateLoginPassword(value: string) {
  return value ? true : 'Введите пароль'
}

export function validateOrganizationName(value: string) {
  const message = 'Введите наименование организации'
  if (!value || value.trim().length === 0 || value.length > 100) {
    return message
  }
  return true
}

export function validatePan(value: string, values: SignupValues) {
  const message = 'Введите корректный УНП'
  if (!value) {
    return values.productionAccess ? message : true
  }
  if (!/^\d+$/.test(value) || value.length < 5 || value.length > 20) {
    return message
  }
  return true
}

export function validateAddress(value: string, values: SignupValues) {
  const message = 'Введите юридический адрес'
  if (!value || value.trim().length === 0) {
    return values.productionAccess ? message : true
  }
  if (value.length > 200) {
    return message
  }
  return true
}

export function validatePhone(value: string) {
  const message = 'Введите телефон'
  if (!value || value.length > 21 || !/^\+\d{1,20}$/.test(value)) {
    return message
  }
  return true
}

function validatePersonName(value: string, message: string, max: number) {
  if (!value || value.trim().length === 0 || value.length > max) {
    return message
  }
  return true
}

export function validateFirstName(value: string) {
  return validatePersonName(value, 'Введите имя', 30)
}

export function validateLastName(value: string) {
  return validatePersonName(value, 'Введите фамилию', 30)
}

export function validateUsername(value: string) {
  if (!value || value.trim().length === 0) {
    return 'Введите логин'
  }
  if (value.length < 5 || value.length > 30) {
    return 'Длина не менее 5 символов и не более 30 символов'
  }
  return true
}

export function validateEmail(value: string) {
  if (!value) {
    return 'Введите E-Mail'
  }
  if (value.length > 50) {
    return 'Введите E-Mail не более 50 символов'
  }
  if (!EMAIL_PATTERN.test(value)) {
    return 'Введите корректный E-Mail'
  }
  return true
}

export function validatePassword(value: string) {
  if (!value) {
    return 'Введите пароль'
  }
  const strong =
    value.trim().length === value.length &&
    value.length >= 8 &&
    value.length <= 30 &&
    /[A-Z]/.test(value) &&
    /[a-z]/.test(value) &&
    /[0-9]/.test(value) &&
    PASSWORD_SPECIAL.test(value)
  return strong ? true : 'Введите надежный пароль'
}

export function validatePasswordConfirmation(value: string, values: SignupValues) {
  if (!value || value !== values.password) {
    return 'Введите верный пароль'
  }
  return true
}

export function validateAccessType(value: string, values: SignupValues) {
  if (!values.productionAccess || value) {
    return true
  }
  return 'Выберите процедуру получения доступа'
}

export function validateApiTypes(_value: boolean, values: SignupValues) {
  if (!values.productionAccess || values.accessType !== 'standard') {
    return true
  }
  if (values.b2b || values.b2c) {
    return true
  }
  return 'Укажите тип API'
}

export function validateTerms(value: boolean) {
  return value ? true : 'Пожалуйста, подтвердите согласие с условиями'
}

export const passwordHint =
  'Пароль должен состоять из латинских букв. Используйте как нижний, так и верхний регистр. Должны использоваться цифры и специальные символы. Длина пароля от 8 до 30 символов.'

export const standardAccessHelp =
  'После нажатия на кнопку будет автоматически сформирована и отправлена заявка на получение (или изменение) стандартного промышленного доступа к Open API, после чего в ближайшее время с вами свяжется сотрудник банка для уточнения деталей и информирования вас о дальнейших шагах.'

export const apiTypeHints = {
  b2b: 'Business-to-business (B2B) – программный интерфейс для автоматизации процессов юридических лиц клиентов банка',
  b2c: 'Business-to-consumer (B2C) – программный интерфейс для автоматизации процессов физических лиц клиентов банка',
} as const
