import { useLanguage, type Lang } from '@/i18n'
import { camData, type Tone } from '../camData'

/**
 * Invented data for the story film (S7): names, figures and messages are made up so the scenes read
 * like the product without exposing any student. Like camData, every label and message follows the
 * site language (`storyData[lang]`, read with `useStoryData()`); figures that do not depend on the
 * language are plain exports.
 */

export const storyUniversities = ['UNP', 'UCE', 'USA'] as const

export const storyAuditTotals = { records: 3126, matched: 3126 }

/** Students the campaign reaches */
export const storyAudience = 2000

/** Problem hook: the operator's count, one message at a time, against the user's "more than 3,000" */
export const storyHookTarget = 3000

export interface AuditRow {
  name: string
  /** What the cross-check found first; `null` = it matched straight away */
  flag: { label: string; tone: Tone } | null
}

/*
 * Problem: the tools the team used, as Excel-like windows (invented data).
 * Rows are the sheet's rows from 2 on (row 1 is the header); a cell can carry a tone the window draws.
 */
export type XlTone = 'dup' | 'err' | 'total' | 'missing' | 'diff'
export interface XlCell {
  v: string
  tone?: XlTone
}
export interface XlSheet {
  file: string
  nameBox: string
  formula: string
  header: string[]
  /** grid-template-columns of the data columns (em of the window) */
  widths: string
  rows: (string | XlCell)[][]
  /** Selected cell: [row index in rows, column index] */
  selected?: [number, number]
  /** Note bubble on the selected cell */
  note?: string
  sheets?: string[]
  status?: string
}

export interface StoryTemplate {
  name: string
  label: string
  meta: string
  state: string
  approved: boolean
  /** Order it is picked in (0 = not picked) */
  pick: number
}

export interface StoryLink {
  url: string
  title: string
  site: string
}

export interface StoryData {
  /** Problem hook: the message typed to each student, one at a time */
  hook: { message: (name: string) => string; online: string }
  /** Signups arriving: the small record cards that fly into the students panel */
  signups: { name: string; course: string }[]
  /** Badge over the students panel: "84 today" */
  today: string
  /** Cross-check: every student, commission by commission; flagged rows end up matching */
  audit: {
    title: string
    sources: string
    records: string
    matched: string
    differences: string
    students: string
    ok: string
    columns: { commission: string; count: number; rows: AuditRow[] }[]
  }
  /** Campaign assignment: the commissions picked and the message sequence */
  assign: { title: string; template: string; commissionsLabel: string; commissions: string[]; audienceLabel: string; button: string }
  /** What each student gets on WhatsApp (burst of notification banners) */
  messages: { title: string; text: string }[]
  /** Time on the notification banners */
  now: string
  /** Links the campaign sends (invented, reserved .example domain) and the preview cards WhatsApp draws for them */
  links: { moodle: StoryLink; zoom: StoryLink }
  /** The two messages every phone of the ring receives */
  ring: { greeting: (name: string) => string; classAt: string }
  /** Quick replies under the campaign's template message */
  replies: string[]
  /** Campaign step 1: the approved Meta templates, two picked in order, one previewed with its variables mapped */
  templates: {
    title: string
    hint: string
    list: StoryTemplate[]
    sequence: string
    preview: { title: string; header: string; body: string[]; footer: string; buttons: string[] }
    mappingTitle: string
    mapping: { v: string; to: string }[]
  }
  /** Payments arriving, in the three currencies */
  tickets: { method: string; amount: string }[]
  receipt: { title: string; number: string; amount: string; via: string }
  /** Report: the different kinds of issue a campaign and the operation run into */
  incidents: {
    title: string
    kpis: { value: number; label: string; tone: Tone }[]
    rows: { label: string; value: number; tone: Tone }[]
  }
  /** Problem: the campus accounts, created by hand one by one in Moodle's own admin form */
  moodleForm: { title: string; fields: { label: string; value: string }[]; button: string; counter: string }
  /** a · the list typed by hand: duplicates and phones with no format */
  listSheet: XlSheet
  /** d · the payments: three currencies added up as plain numbers, a missing currency, a duplicate, a broken cell */
  cashSheet: XlSheet
  /** d · the calculator: the operator adds the total again by hand (expression line, result line) */
  calcSteps: { expr: string; result: string; keys: string[] }[]
  /** e · three copies of the list, tiled like Excel's "Arrange all": the same cell holds three values */
  versions: {
    header: string[]
    row: string[]
    files: { file: string; value: string }[]
    status: string
    note: string
    author: string
  }
  /** Chrome of the spreadsheet window: ribbon tabs (the second one is active), bold/italic/underline, decimals */
  excel: { tabs: string[]; tools: [string, string, string]; decimals: string }
  /** The calculator's title, mode and decimal key */
  calculator: { title: string; mode: string; decimal: string }
}

const dup = (v: string): XlCell => ({ v, tone: 'dup' })
const first = (name: string) => name.split(' ')[0]
const moodleUrl = 'https://campus.cam-edu.example/login'

const es: StoryData = {
  hook: {
    message: (name) => `¡Hola, ${first(name)}! Tu acceso al campus virtual: usuario y contraseña abajo. Cualquier duda, respondé este mensaje.`,
    online: 'en línea',
  },
  signups: [
    { name: 'Larissa Campos', course: 'Medicina' },
    { name: 'Mateus Rocha', course: 'Odontología' },
    { name: 'Júlia Barreto', course: 'Medicina' },
    { name: 'Rafael Moreira', course: 'Fisioterapia' },
    { name: 'Beatriz Cunha', course: 'Medicina' },
    { name: 'Thiago Prado', course: 'Enfermería' },
    { name: 'Isabela Farias', course: 'Medicina' },
    { name: 'Lucas Brandão', course: 'Odontología' },
    { name: 'Manuela Pinto', course: 'Medicina' },
    { name: 'Gustavo Leal', course: 'Nutrición' },
    { name: 'Letícia Rangel', course: 'Medicina' },
    { name: 'Pedro Siqueira', course: 'Fisioterapia' },
    { name: 'Sofia Vilela', course: 'Medicina' },
    { name: 'Enzo Carvalho', course: 'Enfermería' },
  ],
  today: 'hoy',
  audit: {
    title: 'Cotejo por comisión',
    sources: 'Universidad · Sistema · Moodle',
    records: 'Registros',
    matched: 'Cotejados',
    differences: 'Diferencias',
    students: 'alumnos',
    ok: 'Coincide',
    columns: [
      {
        commission: '2A-1',
        count: 48,
        rows: [
          { name: 'Ana Beatriz Moura', flag: null },
          { name: 'Larissa Campos', flag: { label: 'Duplicado', tone: 'red' } },
          { name: 'Diego Fontes Araújo', flag: null },
          { name: 'Mateus Rocha', flag: null },
        ],
      },
      {
        commission: '2B-2',
        count: 41,
        rows: [
          { name: 'Bruno Teixeira Lopes', flag: null },
          { name: 'Júlia Barreto', flag: null },
          { name: 'Rafael Moreira', flag: { label: 'Otra comisión', tone: 'amber' } },
          { name: 'Beatriz Cunha', flag: null },
        ],
      },
      {
        commission: '3C-1',
        count: 37,
        rows: [
          { name: 'Camila Duarte Reis', flag: { label: 'Sin Moodle', tone: 'amber' } },
          { name: 'Thiago Prado', flag: null },
          { name: 'Isabela Farias', flag: null },
          { name: 'Lucas Brandão', flag: null },
        ],
      },
      {
        commission: '4B-1',
        count: 44,
        rows: [
          { name: 'Eduarda Pires Nogueira', flag: { label: 'Duplicado', tone: 'red' } },
          { name: 'Manuela Pinto', flag: null },
          { name: 'Gustavo Leal', flag: null },
          { name: 'Felipe Andrade Cruz', flag: null },
        ],
      },
    ],
  },
  assign: {
    title: 'Asignar campaña',
    template: 'Credenciales de Moodle + clase por Zoom',
    commissionsLabel: 'Comisiones',
    commissions: ['2A-1', '2A-2', '2B-1', '2B-2', '3A-1', '3C-1'],
    audienceLabel: 'alumnos',
    button: 'Enviar campaña',
  },
  messages: [
    { title: 'Moodle', text: 'Tu acceso: usuario y contraseña del campus virtual' },
    { title: 'Zoom', text: 'Clase del miércoles a las 15:30 · enlace de la sala' },
    { title: 'Moodle', text: 'Te inscribimos en la comisión 2A-1' },
    { title: 'Zoom', text: 'Examen parcial: viernes a las 09:00' },
  ],
  now: 'ahora',
  links: {
    moodle: { url: moodleUrl, title: 'Campus virtual · Instituto CAM', site: 'campus.cam-edu.example' },
    zoom: { url: 'https://zoom.cam-edu.example/j/2a1-1530', title: 'Reunión de Zoom · 2A-1 · miércoles 15:30', site: 'zoom.cam-edu.example' },
  },
  ring: {
    greeting: (name) => `¡Hola, ${first(name)}! Tu acceso al campus virtual:`,
    classAt: 'Tu clase del miércoles es a las 15:30:',
  },
  replies: ['Confirmar asistencia', 'Necesito ayuda'],
  templates: {
    title: 'Plantillas de WhatsApp',
    hint: 'Aprobadas por Meta · se envían en orden',
    list: [
      { name: 'credenciales_moodle', label: 'Credenciales de Moodle', meta: 'Utilidad · es_AR', state: 'Aprobada', approved: true, pick: 1 },
      { name: 'acceso_zoom', label: 'Acceso a clase por Zoom', meta: 'Utilidad · es_AR', state: 'Aprobada', approved: true, pick: 2 },
      { name: 'horario_examen', label: 'Horario de examen', meta: 'Utilidad · es_AR', state: 'Aprobada', approved: true, pick: 0 },
      { name: 'recordatorio_asistencia', label: 'Recordatorio de asistencia', meta: 'Marketing · es_AR', state: 'En revisión', approved: false, pick: 0 },
    ],
    sequence: 'Secuencia',
    preview: {
      title: 'Vista previa',
      header: 'Acceso al campus virtual',
      body: ['¡Hola, ', '{{1}}', '! Tu usuario de Moodle es ', '{{2}}', '. Ingresá al campus: ', '{{3}}'],
      footer: 'Instituto CAM · mensaje automático',
      buttons: ['Abrir campus', 'Necesito ayuda'],
    },
    mappingTitle: 'Variables → columnas',
    mapping: [
      { v: '{{1}}', to: 'Nombre' },
      { v: '{{2}}', to: 'Usuario' },
      { v: '{{3}}', to: moodleUrl },
    ],
  },
  tickets: [
    { method: 'PIX', amount: 'R$ 300' },
    { method: 'Efectivo', amount: 'Gs. 220.000' },
    { method: 'Transferencia', amount: 'US$ 40' },
    { method: 'PIX', amount: 'R$ 180' },
    { method: 'Efectivo', amount: 'Gs. 650.000' },
    { method: 'Tarjeta', amount: 'US$ 95' },
  ],
  receipt: { title: 'Comprobante', number: 'Recibo N° 100482', amount: 'Gs. 650.000', via: 'Enviado por WhatsApp' },
  incidents: {
    title: 'Incidencias',
    kpis: [
      { value: 12, label: 'Fallidos', tone: 'red' },
      { value: 9, label: 'Reenviados', tone: 'blue' },
      { value: 21, label: 'Pagos pendientes', tone: 'amber' },
    ],
    rows: [
      { label: 'Número sin WhatsApp', value: 5, tone: 'red' },
      { label: 'Número inválido', value: 4, tone: 'red' },
      { label: 'Mensaje no entregado', value: 3, tone: 'amber' },
      { label: 'Diferencia con Moodle', value: 6, tone: 'amber' },
      { label: 'Pago pendiente', value: 21, tone: 'blue' },
    ],
  },
  moodleForm: {
    title: 'Moodle · Agregar usuario',
    fields: [
      { label: 'Nombre de usuario', value: 'camila.reis' },
      { label: 'Nombre', value: 'Camila' },
      { label: 'Apellido', value: 'Duarte Reis' },
      { label: 'Correo', value: 'camila.reis@•••••.com' },
      { label: 'Curso', value: 'Medicina · 2A-1' },
    ],
    button: 'Crear usuario',
    counter: 'Usuarios creados',
  },
  listSheet: {
    file: camData.es.sheet.title,
    nameBox: 'B3',
    formula: camData.es.sheet.noData,
    header: camData.es.sheet.columns,
    widths: '10.5em 8.5em 7em 6em 6.5em',
    rows: camData.es.sheet.rows,
    selected: [1, 1],
    sheets: ['Alumnos', 'Alumnos (2)', 'Hoja1'],
  },
  cashSheet: {
    file: 'Caja_cobros_FINAL.xlsx',
    nameBox: 'E10',
    formula: '=SUMA(E2:E9)',
    header: ['Fecha', 'Alumno', 'Concepto', 'Moneda', 'Importe', 'Cajera'],
    widths: '5em 7.5em 7em 5em 6.5em 5.5em',
    rows: [
      ['03/03', 'Bruno T.', 'Cuota 2', 'Gs', '220.000', 'Lucía'],
      ['03/03', 'Camila D.', 'Matrícula', 'R$', '300', 'Lucía'],
      ['04/03', 'Diego F.', 'Cuota 2', { v: '', tone: 'missing' }, '40', 'Marta'],
      ['04/03', 'Eduarda P.', 'Certificado', 'Gs', '650.000', 'Marta'].map(dup),
      ['04/03', 'Eduarda P.', 'Certificado', 'Gs', '650.000', 'Marta'].map(dup),
      ['05/03', 'Felipe A.', 'Cuota 3', 'R$', '180', 'Lucía'],
      ['05/03', 'Ana B.', 'Cuota 1', 'US$', '95', 'Marta'],
      ['06/03', 'Gabriela V.', 'Cuota 2', 'Gs', '220.000', 'Lucía'],
      ['', '', '', 'TOTAL', { v: '1.740.615', tone: 'total' }, ''],
      ['', '', '', 'En Gs.', { v: '#¡VALOR!', tone: 'err' }, ''],
    ],
    selected: [8, 4],
    note: '¿? no cuadra: Gs + US$ + R$',
    sheets: ['Marzo', 'Abril', 'Copia de Abril'],
  },
  calcSteps: [
    { expr: '', result: '220.000', keys: ['2', '0'] },
    { expr: '220.000 +', result: '220.000', keys: ['+'] },
    { expr: '220.000 +', result: '650.000', keys: ['6', '5', '0'] },
    { expr: '220.000 + 650.000 +', result: '870.000', keys: ['+'] },
    { expr: '220.000 + 650.000 +', result: '300', keys: ['3', '0'] },
    { expr: '220.000 + 650.000 + 300 =', result: '870.300', keys: ['='] },
  ],
  versions: {
    header: ['Nombre', 'Teléfono', 'Comisión'],
    row: ['Camila D. Reis', '11 9•••-4410'],
    files: [
      { file: 'alumnos_FINAL.xlsx', value: '3C-1' },
      { file: 'alumnos_FINAL_v2.xlsx', value: '2A-1' },
      { file: 'alumnos_FINAL_v2 (1).xlsx', value: '3C-2' },
    ],
    status: 'Última modificación: ¿?',
    note: '¿quién lo cambió?',
    author: 'Nota',
  },
  excel: { tabs: ['Archivo', 'Inicio', 'Insertar', 'Disposición', 'Fórmulas', 'Datos', 'Revisar', 'Vista'], tools: ['N', 'K', 'S'], decimals: ',00' },
  calculator: { title: 'Calculadora', mode: 'Estándar', decimal: ',' },
}

const en: StoryData = {
  hook: {
    message: (name) => `Hi ${first(name)}! Here’s your virtual campus access: username and password below. Any questions? Just reply to this message.`,
    online: 'online',
  },
  signups: [
    { name: 'Larissa Campos', course: 'Medicine' },
    { name: 'Mateus Rocha', course: 'Dentistry' },
    { name: 'Júlia Barreto', course: 'Medicine' },
    { name: 'Rafael Moreira', course: 'Physiotherapy' },
    { name: 'Beatriz Cunha', course: 'Medicine' },
    { name: 'Thiago Prado', course: 'Nursing' },
    { name: 'Isabela Farias', course: 'Medicine' },
    { name: 'Lucas Brandão', course: 'Dentistry' },
    { name: 'Manuela Pinto', course: 'Medicine' },
    { name: 'Gustavo Leal', course: 'Nutrition' },
    { name: 'Letícia Rangel', course: 'Medicine' },
    { name: 'Pedro Siqueira', course: 'Physiotherapy' },
    { name: 'Sofia Vilela', course: 'Medicine' },
    { name: 'Enzo Carvalho', course: 'Nursing' },
  ],
  today: 'today',
  audit: {
    title: 'Cross-check by group',
    sources: 'University · System · Moodle',
    records: 'Records',
    matched: 'Cross-checked',
    differences: 'Differences',
    students: 'students',
    ok: 'Matches',
    columns: [
      {
        commission: '2A-1',
        count: 48,
        rows: [
          { name: 'Ana Beatriz Moura', flag: null },
          { name: 'Larissa Campos', flag: { label: 'Duplicate', tone: 'red' } },
          { name: 'Diego Fontes Araújo', flag: null },
          { name: 'Mateus Rocha', flag: null },
        ],
      },
      {
        commission: '2B-2',
        count: 41,
        rows: [
          { name: 'Bruno Teixeira Lopes', flag: null },
          { name: 'Júlia Barreto', flag: null },
          { name: 'Rafael Moreira', flag: { label: 'Wrong group', tone: 'amber' } },
          { name: 'Beatriz Cunha', flag: null },
        ],
      },
      {
        commission: '3C-1',
        count: 37,
        rows: [
          { name: 'Camila Duarte Reis', flag: { label: 'No Moodle', tone: 'amber' } },
          { name: 'Thiago Prado', flag: null },
          { name: 'Isabela Farias', flag: null },
          { name: 'Lucas Brandão', flag: null },
        ],
      },
      {
        commission: '4B-1',
        count: 44,
        rows: [
          { name: 'Eduarda Pires Nogueira', flag: { label: 'Duplicate', tone: 'red' } },
          { name: 'Manuela Pinto', flag: null },
          { name: 'Gustavo Leal', flag: null },
          { name: 'Felipe Andrade Cruz', flag: null },
        ],
      },
    ],
  },
  assign: {
    title: 'Assign campaign',
    template: 'Moodle credentials + Zoom class',
    commissionsLabel: 'Groups',
    commissions: ['2A-1', '2A-2', '2B-1', '2B-2', '3A-1', '3C-1'],
    audienceLabel: 'students',
    button: 'Send campaign',
  },
  messages: [
    { title: 'Moodle', text: 'Your access: virtual campus username and password' },
    { title: 'Zoom', text: 'Wednesday class at 15:30 · meeting link' },
    { title: 'Moodle', text: 'You’ve been enrolled in group 2A-1' },
    { title: 'Zoom', text: 'Midterm exam: Friday at 09:00' },
  ],
  now: 'now',
  links: {
    moodle: { url: moodleUrl, title: 'Virtual campus · Instituto CAM', site: 'campus.cam-edu.example' },
    zoom: { url: 'https://zoom.cam-edu.example/j/2a1-1530', title: 'Zoom meeting · 2A-1 · Wednesday 15:30', site: 'zoom.cam-edu.example' },
  },
  ring: {
    greeting: (name) => `Hi ${first(name)}! Here’s your virtual campus access:`,
    classAt: 'Your Wednesday class is at 15:30:',
  },
  replies: ['Confirm attendance', 'I need help'],
  templates: {
    title: 'WhatsApp templates',
    hint: 'Approved by Meta · sent in this order',
    list: [
      { name: 'moodle_credentials', label: 'Moodle credentials', meta: 'Utility · en_US', state: 'Approved', approved: true, pick: 1 },
      { name: 'zoom_access', label: 'Zoom class access', meta: 'Utility · en_US', state: 'Approved', approved: true, pick: 2 },
      { name: 'exam_schedule', label: 'Exam schedule', meta: 'Utility · en_US', state: 'Approved', approved: true, pick: 0 },
      { name: 'attendance_reminder', label: 'Attendance reminder', meta: 'Marketing · en_US', state: 'In review', approved: false, pick: 0 },
    ],
    sequence: 'Sequence',
    preview: {
      title: 'Preview',
      header: 'Virtual campus access',
      body: ['Hi ', '{{1}}', '! Your Moodle username is ', '{{2}}', '. Go to the campus: ', '{{3}}'],
      footer: 'Instituto CAM · automated message',
      buttons: ['Open campus', 'I need help'],
    },
    mappingTitle: 'Variables → columns',
    mapping: [
      { v: '{{1}}', to: 'Name' },
      { v: '{{2}}', to: 'Username' },
      { v: '{{3}}', to: moodleUrl },
    ],
  },
  tickets: [
    { method: 'PIX', amount: 'R$ 300' },
    { method: 'Cash', amount: 'Gs 220,000' },
    { method: 'Transfer', amount: 'US$ 40' },
    { method: 'PIX', amount: 'R$ 180' },
    { method: 'Cash', amount: 'Gs 650,000' },
    { method: 'Card', amount: 'US$ 95' },
  ],
  receipt: { title: 'Receipt', number: 'Receipt No. 100482', amount: 'Gs 650,000', via: 'Sent via WhatsApp' },
  incidents: {
    title: 'Issues',
    kpis: [
      { value: 12, label: 'Failed', tone: 'red' },
      { value: 9, label: 'Resent', tone: 'blue' },
      { value: 21, label: 'Pending payments', tone: 'amber' },
    ],
    rows: [
      { label: 'Number without WhatsApp', value: 5, tone: 'red' },
      { label: 'Invalid number', value: 4, tone: 'red' },
      { label: 'Message not delivered', value: 3, tone: 'amber' },
      { label: 'Mismatch with Moodle', value: 6, tone: 'amber' },
      { label: 'Payment pending', value: 21, tone: 'blue' },
    ],
  },
  moodleForm: {
    title: 'Moodle · Add a new user',
    fields: [
      { label: 'Username', value: 'camila.reis' },
      { label: 'First name', value: 'Camila' },
      { label: 'Last name', value: 'Duarte Reis' },
      { label: 'Email', value: 'camila.reis@•••••.com' },
      { label: 'Course', value: 'Medicine · 2A-1' },
    ],
    button: 'Create user',
    counter: 'Users created',
  },
  listSheet: {
    file: camData.en.sheet.title,
    nameBox: 'B3',
    formula: camData.en.sheet.noData,
    header: camData.en.sheet.columns,
    widths: '10.5em 8.5em 7em 6em 6.5em',
    rows: camData.en.sheet.rows,
    selected: [1, 1],
    sheets: ['Students', 'Students (2)', 'Sheet1'],
  },
  cashSheet: {
    file: 'Cash_payments_FINAL.xlsx',
    nameBox: 'E10',
    formula: '=SUM(E2:E9)',
    header: ['Date', 'Student', 'Item', 'Currency', 'Amount', 'Cashier'],
    widths: '5em 7.5em 7em 5em 6.5em 5.5em',
    rows: [
      ['03/03', 'Bruno T.', 'Installment 2', 'Gs', '220,000', 'Lucía'],
      ['03/03', 'Camila D.', 'Enrollment', 'R$', '300', 'Lucía'],
      ['03/04', 'Diego F.', 'Installment 2', { v: '', tone: 'missing' }, '40', 'Marta'],
      ['03/04', 'Eduarda P.', 'Certificate', 'Gs', '650,000', 'Marta'].map(dup),
      ['03/04', 'Eduarda P.', 'Certificate', 'Gs', '650,000', 'Marta'].map(dup),
      ['03/05', 'Felipe A.', 'Installment 3', 'R$', '180', 'Lucía'],
      ['03/05', 'Ana B.', 'Installment 1', 'US$', '95', 'Marta'],
      ['03/06', 'Gabriela V.', 'Installment 2', 'Gs', '220,000', 'Lucía'],
      ['', '', '', 'TOTAL', { v: '1,740,615', tone: 'total' }, ''],
      ['', '', '', 'In Gs', { v: '#VALUE!', tone: 'err' }, ''],
    ],
    selected: [8, 4],
    note: "?? This doesn’t add up: Gs + US$ + R$",
    sheets: ['March', 'April', 'Copy of April'],
  },
  calcSteps: [
    { expr: '', result: '220,000', keys: ['2', '0'] },
    { expr: '220,000 +', result: '220,000', keys: ['+'] },
    { expr: '220,000 +', result: '650,000', keys: ['6', '5', '0'] },
    { expr: '220,000 + 650,000 +', result: '870,000', keys: ['+'] },
    { expr: '220,000 + 650,000 +', result: '300', keys: ['3', '0'] },
    { expr: '220,000 + 650,000 + 300 =', result: '870,300', keys: ['='] },
  ],
  versions: {
    header: ['Name', 'Phone', 'Group'],
    row: ['Camila D. Reis', '11 9•••-4410'],
    files: [
      { file: 'students_FINAL.xlsx', value: '3C-1' },
      { file: 'students_FINAL_v2.xlsx', value: '2A-1' },
      { file: 'students_FINAL_v2 (1).xlsx', value: '3C-2' },
    ],
    status: 'Last modified: ??',
    note: 'who changed it?',
    author: 'Note',
  },
  excel: { tabs: ['File', 'Home', 'Insert', 'Page Layout', 'Formulas', 'Data', 'Review', 'View'], tools: ['B', 'I', 'U'], decimals: '.00' },
  calculator: { title: 'Calculator', mode: 'Standard', decimal: '.' },
}

export const storyData: Record<Lang, StoryData> = { es, en }

/** The film's copy in the active language */
export const useStoryData = (): StoryData => storyData[useLanguage().lang]
