export const consoleMethods = [
    'log',
    'warn',
    'table',
    'clear',
    'debug',
    'error',
] as const

export type ConsoleMethod = typeof consoleMethods[number]

export type CaptureMethod = (nativeMethod: (...data: any[]) => void, ...data: any[]) => void
export type Listeners = Record<ConsoleMethod, CaptureMethod[]>