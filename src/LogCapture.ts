import { consoleMethods, type CaptureMethod, type ConsoleMethod, type Listeners } from "./types.js"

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
export class LogCapture {
    #capture: boolean = false
    #originalMethods: Record<ConsoleMethod, (...data: any[]) => void>
    #listeners: Listeners = {
        log: [], clear: [], debug: [], error: [], table: [], warn: []
    }

    /**
     * Creates a new console capture instance.
     */
    constructor() {
        const consola = console

        this.#originalMethods = {
            log: consola.log, 
            clear: consola.clear, 
            debug: consola.debug, 
            error: consola.error, 
            table: consola.table, 
            warn: consola.warn
        }
    }

    /**
     * Replaces the selected console methods with interceptors.
     */
    #intercept() {
        consoleMethods.forEach(key => {
            console[key] = (...data: any[]) => {
                if (this.#capture && this.#listeners[key].length > 0) {
                    this.#listeners[key].forEach(method => {
                        method(this.#originalMethods[key], ...data)
                    })
                } else {
                    this.#originalMethods[key](...data)
                }
            }
        })
    }

    /**
     * Restores the original console methods.
     */
    #backNormal() {
        consoleMethods.forEach(key => {
            console[key] = this.#originalMethods[key]
        })
    }

    /**
     * Starts capturing console methods.
     */
    start() {
        if (!this.#capture) {
            this.#capture = true
            this.#intercept()
        }
    }

    /**
     * Stops capturing and restores the original console methods.
     */
    stop() {
        if (this.#capture) {
            this.#capture = false
            this.#backNormal()
        }
    }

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
    on(method: ConsoleMethod, ...listeners: CaptureMethod[]) {
        this.#listeners[method].push(...listeners)
    }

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
    off(method: ConsoleMethod, ...listeners: CaptureMethod[]) {
        if (listeners.length == 0) {
            this.#listeners[method] = []
        } else {
            listeners.forEach(listener => {
                const index = this.#listeners[method].indexOf(listener)

                if (index >= 0) {
                    this.#listeners[method].splice(index, 1)
                }
            });
        }
    }

    /**
     * Alias for {@link on}.
     *
     * @param method Console method.
     * @param listeners Functions to be called when the method is used.
     */
    addEventListener(method: ConsoleMethod, ...listeners: CaptureMethod[]) {
        this.on(method, ...listeners)
    }

    /**
     * Alias for {@link off}.
     *
     * @param method Console method.
     * @param listeners Functions to remove.
     */
    removeEventListener(method: ConsoleMethod, ...listeners: CaptureMethod[]) {
        this.off(method, ...listeners)
    }

    /**
     * Returns the registered listeners for each console method.
     */
    get listeners() {
        return this.#listeners
    }

    /**
     * Returns true when console methods are being intercepted.
     */
    get isCapturing() {
        return this.#capture
    }
}