import { supportEmail } from '../site/contacts'
import { documentPath } from './documents'

export type TextPart =
  | { kind: 'text'; value: string }
  | { kind: 'link'; value: string; to: string }

export type CatalogBlock =
  | { kind: 'paragraph'; parts: TextPart[] }
  | { kind: 'list'; items: TextPart[][] }

export type CatalogSection = {
  title: string
  blocks: CatalogBlock[]
  documentation?: string
}

export type CatalogTabId = 'public' | 'b2b'

export type CatalogTab = {
  id: CatalogTabId
  label: string
  lead: string
  sections: CatalogSection[]
}

const authorizationCode = documentPath('authorization', 'authorization-code-1')
const clientCredentials = documentPath('authorization', 'authorization-client-credentials')

function text(value: string): TextPart {
  return { kind: 'text', value }
}

function link(value: string, to: string): TextPart {
  return { kind: 'link', value, to }
}

function paragraph(...parts: TextPart[]): CatalogBlock {
  return { kind: 'paragraph', parts }
}

function list(...items: TextPart[][]): CatalogBlock {
  return { kind: 'list', items }
}

export const rateLimitParts: TextPart[] = [
  text(
    'В ходе опытно-промышленной эксплуатации Партнерам доступно 35 вызовов в минуту на каждый API. При необходимости расширить установленный лимит вызовов API, просим высылать Ваши пожелания на эл. адрес ',
  ),
  link(supportEmail, `mailto:${supportEmail}`),
]

export const catalogTabs: CatalogTab[] = [
  {
    id: 'public',
    label: 'Публичные API',
    lead: 'Актуальные курсы и другая публичная информация',
    sections: [
      {
        title: 'Как начать?',
        blocks: [
          list(
            [text('Зарегистрируйтесь и авторизуйтесь на портале')],
            [text('Ознакомьтесь с условиями соглашения и отметьте флажок согласия')],
            [
              text(
                'Просто обращайтесь из своего приложения к Публичным сервисам API без необходимости авторизации и получайте последнюю актуальную информацию по курсам валют и другим публичным данным',
              ),
            ],
          ),
        ],
      },
      {
        title: 'Банк',
        documentation: documentPath('bank'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать основную информацию о банке и его месторасположении, включая координаты.',
            ),
          ),
        ],
      },
      {
        title: 'Отделения',
        documentation: documentPath('bank_branches'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать контактные данные, режим работы, координаты и другую информацию о пунктах обслуживания.',
            ),
          ),
        ],
      },
      {
        title: 'Курсы валют',
        documentation: documentPath('exchange_rates'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать актуальные на сегодня курсы обмена валют в Neo-банке для бизнеса и физических лиц.',
            ),
          ),
        ],
      },
      {
        title: 'Банкоматы',
        documentation: documentPath('cash_machines'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать расположение, время работы и другую информацию банкоматов.',
            ),
          ),
        ],
      },
      {
        title: 'Кредитные продукты',
        documentation: documentPath('credits'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать характеристики, условия и другую информацию о кредитах.',
            ),
          ),
        ],
      },
      {
        title: 'Переводы',
        documentation: documentPath('transfers'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать информацию о переводах денежных средств в каналах ДБО.',
            ),
          ),
        ],
      },
    ],
  },
  {
    id: 'b2b',
    label: 'B2B',
    lead: 'API информации юридических лиц - клиентов Neo-банка',
    sections: [
      {
        title: 'Как начать?',
        blocks: [
          list(
            [text('Зарегистрируйтесь и авторизуйтесь на портале')],
            [text('Получите промышленный доступ к API')],
            [text('Создайте приложение с указанием сервиса NEO Open API')],
            [
              text(
                'Авторизуйте клиентов банка в вашем приложении по протоколу OpenID Connect',
              ),
            ],
          ),
        ],
      },
      {
        title: 'Авторизация',
        documentation: documentPath('authorization'),
        blocks: [
          paragraph(text('Сервис, позволяющий:')),
          list(
            [
              text(
                'клиентам банка авторизоваться в стороннем приложении, используя надежно защищенный канал через ',
              ),
              link('Authorization Code', authorizationCode),
              text(';'),
            ],
            [
              text('вашему приложению получать токен доступа с помощью потока '),
              link('Client Credentials Grant', clientCredentials),
              text(';'),
            ],
            [
              text('авторизовать согласие клиента и получить токен доступа с помощью '),
              link('Authorization Code', authorizationCode),
              text('.'),
            ],
          ),
          paragraph(text('Реализован с помощью протокола OAuth 2.0 OIDC (OpenID Connect Core)')),
        ],
      },
      {
        title: 'Согласия',
        documentation: documentPath('account_consent'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет создать или отозвать Согласие на предоставление данных клиента вашему приложению от Поставщика API.',
            ),
          ),
          paragraph(
            text('Для создания Согласия необходимо получить токен доступа через поток '),
            link('Client Credentials Grant', clientCredentials),
            text('.'),
          ),
          paragraph(
            text(
              'Для получения информации по счетам, выпискам и транзакциям должно быть авторизовано Согласие клиента. Авторизовать Согласие нужно через поток ',
            ),
            link('Authorization Code', authorizationCode),
            text(
              '. Для этого в запросе необходимо указать accountConsentId - уникальный идентификатор, полученный в ответе на запрос создания Согласия.',
            ),
          ),
        ],
      },
      {
        title: 'Счета',
        documentation: documentPath('accounts'),
        blocks: [
          paragraph(
            text('Сервис позволяет получать список счетов клиента, актуальный баланс по ним.'),
          ),
        ],
      },
      {
        title: 'Выписки и транзакции',
        documentation: documentPath('statements'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет получать информацию о входящем и исходящем остатке по балансу, о транзакциях по счету.',
            ),
          ),
        ],
      },
      {
        title: 'Платежи',
        documentation: documentPath('payments'),
        blocks: [
          paragraph(
            text(
              'Сервис позволяет создавать, подписывать и получать детальную информацию о документах.',
            ),
          ),
        ],
      },
    ],
  },
]
