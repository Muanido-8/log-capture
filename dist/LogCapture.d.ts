import { type CaptureMethod, type ConsoleMethod, type Listeners } from "./types.js";
/**
 * Intercepts selected console methods and allows listeners
 * to receive their calls.
 *
 * @example
 * logCapture = new LogCapture()
 *
 * logCapture.on('error', (original, ...args) => {
 *     saveError(args)
 *     original(...args)
 * })
 *
 * logCapture.start()
 * console.error('Ops!')
 */
export declare class LogCapture {
    #private;
    /**
     * Creates a new console capture instance.
     */
    constructor();
    /**
     * Starts capturing console methods.
     */
    start(): void;
    /**
     * Stops capturing and restores the original console methods.
     */
    stop(): void;
    /**
     * Adds listeners to a console method.
     *
     * The original console method is provided as the first argument
     * to each listener.
     *
     * Do not call `console.log()`, `console.error()`, or another
     * intercepted console method inside a listener, as this can
     * cause an infinite loop.
     *
     * @param method Console method to intercept.
     * @param listeners Functions to be called when the method is used.
     *
     * @example
     * logCapture.on('error', (original, ...args) => {
     *     saveError(args)
     *     original(...args)
     * })
     */
    on(method: ConsoleMethod, ...listeners: CaptureMethod[]): void;
    /**
     * Removes listeners from a console method.
     *
     * If no listeners are provided, all listeners for the method are removed.
     *
     * @param method Console method.
     * @param listeners Functions to remove.
     *
     * @example
     * logCapture.off('error', handleError)
     *
     * @example
     * logCapture.off('error')
     */
    off(method: ConsoleMethod, ...listeners: CaptureMethod[]): void;
    /**
     * Alias for {@link on}.
     *
     * @param method Console method.
     * @param listeners Functions to be called when the method is used.
     */
    addEventListener(method: ConsoleMethod, ...listeners: CaptureMethod[]): void;
    /**
     * Alias for {@link off}.
     *
     * @param method Console method.
     * @param listeners Functions to remove.
     */
    removeEventListener(method: ConsoleMethod, ...listeners: CaptureMethod[]): void;
    /**
     * Returns the registered listeners for each console method.
     */
    get listeners(): Listeners;
    /**
     * Returns true when console methods are being intercepted.
     */
    get isCapturing(): boolean;
}
//# sourceMappingURL=LogCapture.d.ts.map