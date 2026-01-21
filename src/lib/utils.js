/**
 * Utility function to merge class names
 * Similar to clsx/classnames but lightweight
 */
export function cn(...classes) {
    return classes
        .filter(Boolean)
        .join(' ')
        .trim();
}
