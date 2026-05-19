let idCounter = 0;
export function useId(prefix = "nexa") {
    return `${prefix}-${++idCounter}`;
}
