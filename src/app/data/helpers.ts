import { useState } from "react";
import { RollTableEntry } from "./chance";

export function useLockableField(initialValue: string) {
    const [value, setValue] = useState(initialValue);
    const [locked, setLocked] = useState(false);
    return { value, setValue, locked, setLocked };
}

export function flattenTable<T>(entries: RollTableEntry<T>[]): T[] {
    return entries.reduce<T[]>((acc, entry) => {
        if (Array.isArray(entry)) {
            acc.push(...flattenTable(entry));
        } else {
            if (!acc.includes(entry)) {
                acc.push(entry);
            }
        }
        return acc;
    }, []);
}