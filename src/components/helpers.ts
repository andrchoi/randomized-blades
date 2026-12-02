import { useState } from "react";
import { RollTableEntry } from "./chance";

export interface LockableFieldData<T> {
    name: string;
    rollTable: RollTableEntry<T>[];
    displayItems: T[];
}

export function useLockableField<T>(
    initialValue: string,
    fieldData: LockableFieldData<T>
) {
    const [value, setValue] = useState(initialValue);
    const [locked, setLocked] = useState(false);

    return {
        ...fieldData,
        value,
        setValue,
        locked,
        setLocked
    };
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