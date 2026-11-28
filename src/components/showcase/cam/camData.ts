import { useLanguage, type Lang } from '@/i18n'

/**
 * Invented data for the Instituto CAM mockups. Nothing here comes from the real system: names,
 * documents, phones, universities and figures are made up so the screens read like the product
 * without exposing any student. Every label and message follows the site language (`camData[lang]`,
 * read with `useCamData()`): the panel, the student's signup form and the WhatsApp messages the
 * student receives. Figures that do not depend on the language are plain exports.
 */

/** Sections of the panel's top bar (ids; the labels are in `CamData.nav`) */
export const camTabs = ['students', 'data', 'moodle', 'whatsapp', 'payments', 'admin'] as const
export type CamTab = (typeof camTabs)[number]

export type Tone = 'green' | 'amber' | 'red' | 'blue' | 'muted'

export interface CamStudent {
  name: string
  university: string
  commission: string
  check: { label: string; tone: Tone }
  moodle: { label: string; tone: Tone }
}

export interface CamKpi {
  value: string
  label: string
  tone?: Tone
}

/** A WhatsApp message the student receives from the institute (invented values) */
export interface CamChatMessage {
  time: string
  /** Template message: bold header, body, footer and quick-reply buttons under the bubble */
  header?: string
  body: string
  footer?: string
  buttons?: string[]
  /** Link with its preview card */
  link?: { url: string; title: string; site: string }
  /** Attached document (the payment receipt) */
  file?: { name: string; meta: string }
}

export interface CamData {
  /** Intl locale of the panel's numbers */
  locale: string
  nav: Record<CamTab, string>
  students: {
    title: string
    search: string
    /** Name, university, commission, cross-check, Moodle */
    columns: [string, string, string, string, string]
    rows: CamStudent[]
    kpis: CamKpi[]
  }
  campaign: {
    title: string
    name: string
    messages: string[]
    state: string
    /** "1,948 of 2,000 accepted" */
    of: string
    accepted: string
    note: string
    delivered: string
    read: string
    failed: string
    pending: string
  }
  report: { title: string; download: string; kpis: CamKpi[] }
  payment: {
    title: string
    studentLabel: string
    conceptLabel: string
    amountLabel: string
    receivedLabel: string
    cashierLabel: string
    reviewTitle: string
    owedLabel: string
    save: string
    student: string
    concept: string
    amount: string
    received: { method: string; amount: string }[]
    cashier: string
    owed: string
    receipt: string
  }
  signup: {
    title: string
    hint: string
    fields: { label: string; value: string }[]
    phoneLabel: string
    phone: { prefix: string; flag: string; value: string }
    submit: string
  }
  /** The student's WhatsApp chat with the institute, as WhatsApp (Android, light) shows it */
  chat: {
    contact: string
    status: string
    day: string
    composer: string
    messages: CamChatMessage[]
  }
  /** The spreadsheet the team used before: rows typed by hand (problem scene) */
  sheet: {
    title: string
    columns: string[]
    rows: string[][]
    /** Cell values that mark a doubt or a missing value (the film flashes them) */
    unknown: string
    noData: string
  }
}

export const camCampaignStats = { total: 2000, sent: 1948, delivered: 1903, read: 1187, failed: 7 }

/** Messages per commission for the report's bar chart (share of the tallest bar) */
export const camReportBars = [
  { commission: '2A-1', value: 0.92 },
  { commission: '2A-2', value: 0.78 },
  { commission: '2B-1', value: 1 },
  { commission: '2B-2', value: 0.84 },
  { commission: '3A-1', value: 0.66 },
  { commission: '3A-2', value: 0.88 },
  { commission: '3B-1', value: 0.72 },
  { commission: '4A-1', value: 0.95 },
]

const es: CamData = {
  locale: 'es-PY',
  nav: { students: 'Alumnos', data: 'Datos', moodle: 'Moodle', whatsapp: 'WhatsApp', payments: 'Pagos', admin: 'Administración' },
  students: {
    title: 'Alumnos',
    search: 'Buscar por nombre, documento, teléfono…',
    columns: ['Nombre', 'Univ.', 'Comisión', 'Cotejo', 'Moodle'],
    rows: [
      { name: 'Ana Beatriz Moura', university: 'UNP', commission: '2A-1', check: { label: 'Coincide', tone: 'green' }, moodle: { label: 'Alta', tone: 'green' } },
      { name: 'Bruno Teixeira Lopes', university: 'UCE', commission: '2B-2', check: { label: 'Coincide', tone: 'green' }, moodle: { label: 'Alta', tone: 'green' } },
      { name: 'Camila Duarte Reis', university: 'UNP', commission: '3C-1', check: { label: 'Pendiente', tone: 'amber' }, moodle: { label: '—', tone: 'muted' } },
      { name: 'Diego Fontes Araújo', university: 'USA', commission: '2A-2', check: { label: 'Coincide', tone: 'green' }, moodle: { label: 'Alta', tone: 'green' } },
      { name: 'Eduarda Pires Nogueira', university: 'UCE', commission: '4B-1', check: { label: 'Duplicado', tone: 'red' }, moodle: { label: '—', tone: 'muted' } },
      { name: 'Felipe Andrade Cruz', university: 'UNP', commission: '3A-3', check: { label: 'Coincide', tone: 'green' }, moodle: { label: 'Alta', tone: 'green' } },
      { name: 'Gabriela Viana Melo', university: 'USA', commission: '2C-1', check: { label: 'Coincide', tone: 'green' }, moodle: { label: 'Alta', tone: 'green' } },
    ],
    kpis: [
      { value: '3.126', label: 'Total registrados' },
      { value: '84', label: 'Registrados hoy' },
      { value: '2.988', label: 'Cotejados', tone: 'green' },
      { value: '138', label: 'Pendientes', tone: 'amber' },
    ],
  },
  campaign: {
    title: 'Seguimiento de campaña',
    name: '2A-1 · Credenciales → Zoom',
    messages: ['Credenciales de Moodle', 'Acceso a clase por Zoom'],
    state: 'Enviando',
    of: 'de',
    accepted: 'aceptados',
    note: 'Aceptación no significa entrega',
    delivered: 'Entregados',
    read: 'Leídos',
    failed: 'Fallidos',
    pending: 'Pendientes',
  },
  report: {
    title: 'Informe de envíos',
    download: 'Descargar PDF',
    kpis: [
      { value: '3.126', label: 'Alumnos' },
      { value: '2.954', label: 'Enviados' },
      { value: '96%', label: 'Entregados', tone: 'green' },
      { value: '12', label: 'Fallidos', tone: 'red' },
    ],
  },
  payment: {
    title: 'Nuevo pago',
    studentLabel: 'Alumno',
    conceptLabel: 'Concepto',
    amountLabel: 'Importe',
    receivedLabel: 'Recibido',
    cashierLabel: 'Cajera',
    reviewTitle: 'Revisar antes de guardar',
    owedLabel: 'Queda debiendo',
    save: 'Guardar y enviar comprobante',
    student: 'Camila Duarte Reis',
    concept: 'Certificación CAM ELE',
    amount: 'Gs. 650.000',
    received: [
      { method: 'PIX', amount: 'R$ 300' },
      { method: 'Efectivo', amount: 'Gs. 220.000' },
    ],
    cashier: 'Lucía Benítez',
    owed: 'Gs. 0',
    receipt: 'Recibo N° 100482',
  },
  signup: {
    title: 'Completá tus datos',
    hint: 'Lleva menos de 2 minutos.',
    fields: [
      { label: 'Universidad', value: 'UNP' },
      { label: 'Nombre', value: 'Camila' },
      { label: 'Apellido', value: 'Duarte Reis' },
      { label: 'Documento (CPF)', value: '412.•••.•••-27' },
      { label: 'Carrera', value: 'Medicina · 2º semestre' },
    ],
    phoneLabel: 'Teléfono / WhatsApp',
    phone: { prefix: '+55', flag: 'BR', value: '11 98•••-4410' },
    submit: 'Enviar inscripción',
  },
  chat: {
    contact: 'Instituto CAM',
    status: 'Cuenta de empresa',
    day: 'HOY',
    composer: 'Mensaje',
    messages: [
      {
        time: '09:41',
        header: 'Acceso al campus virtual',
        body: '¡Hola, Camila! Tu usuario de Moodle es camila.reis. La contraseña se envió solo a vos.',
        footer: 'Instituto CAM · mensaje automático',
        buttons: ['Confirmar asistencia', 'Necesito ayuda'],
      },
      {
        time: '09:42',
        body: 'Tu clase del miércoles es a las 15:30 por Zoom.',
        link: { url: 'zoom.us/j/•••••••', title: 'Clase 2A-1 · Zoom', site: 'zoom.us' },
      },
      {
        time: '17:06',
        body: 'Recibimos tu pago de Gs. 650.000.',
        file: { name: 'Recibo_100482.pdf', meta: '1 página · PDF' },
      },
    ],
  },
  sheet: {
    title: 'alumnos_2026_FINAL_v3.xlsx',
    columns: ['Nombre', 'Teléfono', 'Universidad', 'Comisión', 'Moodle'],
    rows: [
      ['Ana B. Moura', '11 9•••-2231', 'UNP', '2A-1', '¿?'],
      ['Bruno T. Lopes', '(sin dato)', 'UCE', '2B-2', 'pendiente'],
      ['Camila D. Reis', '11 9•••-4410', 'UNP', '', ''],
      ['Diego F. Araújo', '21 9•••-0918', 'USA', '2A-2', 'cargado'],
      ['Eduarda P. Nogueira', '11 9•••-7745', 'UCE', '4B-1', ''],
      ['Eduarda Nogueira', '11 9•••-7745', 'UCE', '4B-1', '¿?'],
      ['Felipe A. Cruz', '', 'UNP', '3A-3', 'pendiente'],
    ],
    unknown: '¿?',
    noData: '(sin dato)',
  },
}

const en: CamData = {
  locale: 'en-US',
  nav: { students: 'Students', data: 'Data', moodle: 'Moodle', whatsapp: 'WhatsApp', payments: 'Payments', admin: 'Admin' },
  students: {
    title: 'Students',
    search: 'Search by name, ID, phone…',
    columns: ['Name', 'Univ.', 'Commission', 'Cross-check', 'Moodle'],
    rows: [
      { name: 'Ana Beatriz Moura', university: 'UNP', commission: '2A-1', check: { label: 'Matches', tone: 'green' }, moodle: { label: 'Enrolled', tone: 'green' } },
      { name: 'Bruno Teixeira Lopes', university: 'UCE', commission: '2B-2', check: { label: 'Matches', tone: 'green' }, moodle: { label: 'Enrolled', tone: 'green' } },
      { name: 'Camila Duarte Reis', university: 'UNP', commission: '3C-1', check: { label: 'Pending', tone: 'amber' }, moodle: { label: '—', tone: 'muted' } },
      { name: 'Diego Fontes Araújo', university: 'USA', commission: '2A-2', check: { label: 'Matches', tone: 'green' }, moodle: { label: 'Enrolled', tone: 'green' } },
      { name: 'Eduarda Pires Nogueira', university: 'UCE', commission: '4B-1', check: { label: 'Duplicate', tone: 'red' }, moodle: { label: '—', tone: 'muted' } },
      { name: 'Felipe Andrade Cruz', university: 'UNP', commission: '3A-3', check: { label: 'Matches', tone: 'green' }, moodle: { label: 'Enrolled', tone: 'green' } },
      { name: 'Gabriela Viana Melo', university: 'USA', commission: '2C-1', check: { label: 'Matches', tone: 'green' }, moodle: { label: 'Enrolled', tone: 'green' } },
    ],
    kpis: [
      { value: '3,126', label: 'Total registered' },
      { value: '84', label: 'Registered today' },
      { value: '2,988', label: 'Cross-checked', tone: 'green' },
      { value: '138', label: 'Pending', tone: 'amber' },
    ],
  },
  campaign: {
    title: 'Campaign tracking',
    name: '2A-1 · Credentials → Zoom',
    messages: ['Moodle credentials', 'Zoom class access'],
    state: 'Sending',
    of: 'of',
    accepted: 'accepted',
    note: 'Accepted does not mean delivered',
    delivered: 'Delivered',
    read: 'Read',
    failed: 'Failed',
    pending: 'Pending',
  },
  report: {
    title: 'Delivery report',
    download: 'Download PDF',
    kpis: [
      { value: '3,126', label: 'Students' },
      { value: '2,954', label: 'Sent' },
      { value: '96%', label: 'Delivered', tone: 'green' },
      { value: '12', label: 'Failed', tone: 'red' },
    ],
  },
  payment: {
    title: 'New payment',
    studentLabel: 'Student',
    conceptLabel: 'Item',
    amountLabel: 'Amount',
    receivedLabel: 'Received',
    cashierLabel: 'Cashier',
    reviewTitle: 'Review before saving',
    owedLabel: 'Balance due',
    save: 'Save and send receipt',
    student: 'Camila Duarte Reis',
    concept: 'CAM ELE certification',
    amount: 'Gs 650,000',
    received: [
      { method: 'PIX', amount: 'R$ 300' },
      { method: 'Cash', amount: 'Gs 220,000' },
    ],
    cashier: 'Lucía Benítez',
    owed: 'Gs 0',
    receipt: 'Receipt No. 100482',
  },
  signup: {
    title: 'Complete your details',
    hint: 'It takes less than 2 minutes.',
    fields: [
      { label: 'University', value: 'UNP' },
      { label: 'First name', value: 'Camila' },
      { label: 'Last name', value: 'Duarte Reis' },
      { label: 'ID (CPF)', value: '412.•••.•••-27' },
      { label: 'Program', value: 'Medicine · 2nd semester' },
    ],
    phoneLabel: 'Phone / WhatsApp',
    phone: { prefix: '+55', flag: 'BR', value: '11 98•••-4410' },
    submit: 'Submit signup',
  },
  chat: {
    contact: 'Instituto CAM',
    status: 'Business account',
    day: 'TODAY',
    composer: 'Message',
    messages: [
      {
        time: '09:41',
        header: 'Virtual campus access',
        body: 'Hi Camila! Your Moodle username is camila.reis. The password was sent only to you.',
        footer: 'Instituto CAM · automated message',
        buttons: ['Confirm attendance', 'I need help'],
      },
      {
        time: '09:42',
        body: 'Your Wednesday class is at 15:30 on Zoom.',
        link: { url: 'zoom.us/j/•••••••', title: 'Class 2A-1 · Zoom', site: 'zoom.us' },
      },
      {
        time: '17:06',
        body: 'We received your payment of Gs 650,000.',
        file: { name: 'Receipt_100482.pdf', meta: '1 page · PDF' },
      },
    ],
  },
  sheet: {
    title: 'students_2026_FINAL_v3.xlsx',
    columns: ['Name', 'Phone', 'University', 'Commission', 'Moodle'],
    rows: [
      ['Ana B. Moura', '11 9•••-2231', 'UNP', '2A-1', '??'],
      ['Bruno T. Lopes', '(no data)', 'UCE', '2B-2', 'pending'],
      ['Camila D. Reis', '11 9•••-4410', 'UNP', '', ''],
      ['Diego F. Araújo', '21 9•••-0918', 'USA', '2A-2', 'loaded'],
      ['Eduarda P. Nogueira', '11 9•••-7745', 'UCE', '4B-1', ''],
      ['Eduarda Nogueira', '11 9•••-7745', 'UCE', '4B-1', '??'],
      ['Felipe A. Cruz', '', 'UNP', '3A-3', 'pending'],
    ],
    unknown: '??',
    noData: '(no data)',
  },
}

export const camData: Record<Lang, CamData> = { es, en }

/** The mockups' copy in the active language */
export const useCamData = (): CamData => camData[useLanguage().lang]
