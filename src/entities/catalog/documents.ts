export const documentTitles: Record<string, string> = {
  authorization: 'Авторизация',
  account_consent: 'Согласия',
  accounts: 'Счета',
  statements: 'Выписки и транзакции',
  payments: 'Платежи',
  bank: 'Банк',
  bank_branches: 'Отделения',
  exchange_rates: 'Курсы валют',
  cash_machines: 'Банкоматы',
  credits: 'Кредитные продукты',
  transfers: 'Переводы',
}

export function documentPath(slug: string, hash?: string) {
  const path = `/documentation/${slug}`
  return hash ? `${path}#${hash}` : path
}
