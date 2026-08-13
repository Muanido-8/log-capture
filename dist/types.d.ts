export declare const consoleMethods: readonly ['log', 'warn', 'table', 'clear', 'debug', 'error'];
export type ConsoleMethod = typeof consoleMethods[number];
export type CaptureMethod = (nativeMethod: (...data: any[]) => void, ...data: any[]) => void;
export type Listeners = Record<ConsoleMethod, CaptureMethod[]>;
//# sourceMappingURL=types.d.ts.map