const dieSides = 6;

export function getRandomNumber(range: number) {
    return Math.floor(Math.random() * range)
};

export function rollDie(sides: number = dieSides) {
    return Math.floor(Math.random()*sides);
}

export function rollOnTable(table: RollTableEntry<string>[]) {
    const tableSize = table.length;
    const roll = rollDie();
    let index: number;

    if (tableSize > dieSides) {
        // if table size exceeds die sides, then no dice apply. Any index is valid.
        index = getRandomNumber(tableSize);
    }
    else if (dieSides % tableSize === 0) {
        // if table divides evenly into {dieSides}, map roll into appropriate index
        // eg for a d6 with table length 2: 1-3 map to index 0, 4-6 map to index 1
        const actualRange = dieSides / tableSize;
        index = Math.floor(roll / actualRange);
        
    } else {
        // reroll if die result is larger than the table entries
        if (roll + 1 > tableSize) {
            // console.log("reroll");
            return rollOnTable(table);
        }
        index = roll;
    }
    const item = table[index];
    // console.log({item, roll, index});
    

    if (Array.isArray(item)) {
        return rollOnTable(item);
    }

    return item;
}

export type RollTableEntry<T> = T | RollTableEntry<T>[];