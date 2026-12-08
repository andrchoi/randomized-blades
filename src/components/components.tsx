import { Host, Picker, Switch } from "@expo/ui";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { Button, FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { rollOnTable, RollTableEntry } from "./chance";
import { clearSavedCards, getSavedCards, prependSavedCard, removeSavedCard } from "./storage";

export const styles = StyleSheet.create({
    rollPage: {
        backgroundColor: "#0e0e0e",
        minHeight: "100%",
    },
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        padding: 20,
        gap: 6,
    },
    sentence: {
        color: "#ccc",
    },
    textContainer: {
        width: '90%',
        alignSelf: 'center',
        gap: 16
    }
});

interface Field {
    locked: boolean;
    rollTable: any[];
    value: string;
    setValue: (val: string) => void;
    setLocked: (locked: boolean) => void;
}

interface FieldControlProps {
    fields: Record<string, Field>;
    itemTypeKey?: string;
    cardFormat?: string;
}

export const randomizeFields = (fields: Record<string, Field>) => {
    Object.values(fields).forEach(({ locked, rollTable, setValue }) => {
        if (!locked && rollTable && rollTable.length > 0) {
            setValue(rollOnTable(rollTable));
        }
    });
};

export const setFieldLocks = (fields: Record<string, Field>, shouldLock: boolean) => {
    Object.values(fields).forEach(({ setLocked }) => {
        setLocked(shouldLock);
    });
};

export function RollerControls({
    fields,
    itemTypeKey = "Item"
}: FieldControlProps) {
    const handleRandomize = () => randomizeFields(fields);
    const handleLockAll = () => setFieldLocks(fields, true);
    const handleUnlockAll = () => setFieldLocks(fields, false);

    return (
        <View style={{ alignItems: "center", padding: 20, gap: 10 }}>
            <Button title={"Roll New " + itemTypeKey} onPress={handleRandomize} />
            <View style={{ flexDirection: 'row', gap: 10, padding: 20 }}>
                <Button title="Lock All" onPress={handleLockAll} />
                <Button title="Unlock All" onPress={handleUnlockAll} />
            </View>
        </View>
    );
}

export type LockableField = {
    value: string;
    setValue: Dispatch<SetStateAction<string>>;
    locked: boolean;
    setLocked: Dispatch<SetStateAction<boolean>>;
};

export function ItemPicker({
    options,
    field
}: {
    options: { toString(): string }[];
    field: LockableField;
}) {
    const [open, setOpen] = useState(false);

    return (
        <View style={chipStyles.wrapper}>
            {/* Top: Inline picker trigger */}
            <Pressable
                disabled={field.locked}
                onPress={() => setOpen(true)}
                style={[
                    chipStyles.pickerButton,
                    field.locked && chipStyles.lockedButton,
                ]}
            >
                <Text
                    style={chipStyles.pickerText}
                >
                    {field.value || "(Select)"}
                </Text>
                <Text style={chipStyles.chevron}>▾</Text>
            </Pressable>

            <View style={{ flexDirection: "row", alignItems: "center", padding: 5, alignSelf: "flex-start" }}>
                <Host matchContents>
                    <Switch value={field.locked} onValueChange={field.setLocked} />
                </Host>
                <Text style={{ marginLeft: 6, fontSize: 16 }}>🔒</Text>
            </View>

            {/* Android-safe selection modal */}
            <Modal
                visible={open}
                transparent
                animationType="fade"
                onRequestClose={() => setOpen(false)}
            >
                <Pressable style={chipStyles.backdrop} onPress={() => setOpen(false)}>
                    <View style={chipStyles.sheet} onStartShouldSetResponder={() => true}>
                        <ScrollView style={{ maxHeight: 320 }}>
                            {options.map((opt, idx) => {
                                const str = opt.toString();
                                const selected = str === field.value;
                                return (
                                    <Pressable
                                        key={idx}
                                        onPress={() => {
                                            field.setValue(str);
                                            setOpen(false);
                                        }}
                                        style={[
                                            chipStyles.optionRow,
                                            selected && chipStyles.optionSelected,
                                        ]}
                                    >
                                        <Text style={chipStyles.optionText}>{str}</Text>
                                    </Pressable>
                                );
                            })}
                        </ScrollView>
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}

const chipStyles = StyleSheet.create({
    wrapper: {
        alignSelf: "flex-start",
        alignItems: "center",
        marginHorizontal: 3,
        marginTop: 6,
    },
    pickerButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#1c1c1e",
        borderColor: "#3a3a3c",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 4,
        maxWidth: 220,
    },
    lockedButton: {
        opacity: 0.65,
        borderColor: "#636366",
    },
    pickerText: {
        color: "#fff",
        fontSize: 15,
        flexShrink: 1,
    },
    lockedText: {
        color: "#d1d1d6",
    },
    chevron: {
        color: "#a1a1aa",
        marginLeft: 4,
        fontSize: 12,
    },
    lockRow: {
        marginTop: 3,
        paddingHorizontal: 4,
        paddingVertical: 1,
    },
    lockText: {
        color: "#a1a1aa",
        fontSize: 11,
    },
    backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.65)",
        justifyContent: "center",
        padding: 20,
    },
    sheet: {
        backgroundColor: "#1c1c1e",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: "#2c2c2e",
    },
    sheetTitle: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 10,
    },
    optionRow: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    optionSelected: {
        backgroundColor: "#2c2c2e",
    },
    optionText: {
        color: "#fff",
        fontSize: 15,
    },
});

export interface SavedCard {
    id: string;
    timestamp: string;
    formattedContent: string;
}

const generateSavedCard = (fields: Record<string, Field>, cardFormat?: string): SavedCard => {
    let formattedContent = "";

    if (cardFormat) {
        formattedContent = cardFormat
    } else {
        formattedContent =
            Object.entries(fields)
                .map(([key, field]) => `${key}: ${field.value || "(empty)"}`)
                .join('\n')
    }

    return {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString(),
        formattedContent,
    };
};

const removeCardById = (
    id: string,
    setSavedCards: React.Dispatch<React.SetStateAction<SavedCard[]>>
) => {
    setSavedCards((prevCards) => prevCards.filter((card) => card.id !== id));
};

export function SavedTextCardManager({
    fields,
    itemTypeKey = "Item",
    cardFormat
}: FieldControlProps) {
    const [savedCards, setSavedCards] = useState<SavedCard[]>([]);
    const storageKey = "saved" + itemTypeKey + "s";

    useEffect(() => {
        let isMounted = true;
        getSavedCards(storageKey).then((cards) => {
            if (isMounted) {
                setSavedCards(cards);
            }
        });

        return () => {
            isMounted = false;
        };
    }, [storageKey]);

    const handleSave = () => {
        const newCard = generateSavedCard(fields, cardFormat);
        setSavedCards((prevCards) => [newCard, ...prevCards]);
        prependSavedCard(storageKey, newCard);
    };

    const handleDelete = (id: string) => {
        removeCardById(id, setSavedCards);
        removeSavedCard(storageKey, id);
    };

    const handleClear = () => {
        setSavedCards([]);
        clearSavedCards(storageKey);
    }

    const managerStyles = StyleSheet.create({
        container: {
            width: '80%',
            alignSelf: 'center',
        },
        buttonWrapper: {
            alignSelf: 'center',
            margin: 10,
        },
        listContainer: {
            gap: 8,
        },
        card: {
            position: 'relative',
            borderWidth: 1,
            borderColor: '#ccc',
            padding: 10,
            paddingTop: 36, // leave room for the absolute positioned delete button
            borderRadius: 4,
        },
        deleteButtonWrapper: {
            position: 'absolute',
            top: 4,
            right: 4,
        },
    } as any);

    return (
        <View style={managerStyles.container}>
            <View style={managerStyles.buttonWrapper}>
                <Button title={"Save " + itemTypeKey} onPress={handleSave} />
            </View>

            <FlatList
                data={savedCards}
                keyExtractor={(item) => item.id}
                contentContainerStyle={managerStyles.listContainer}
                renderItem={({ item }) => (
                    <View style={managerStyles.card}>
                        <View style={managerStyles.deleteButtonWrapper}>
                            <Button title="✕" color="#ff5252" onPress={() => handleDelete(item.id)} />
                        </View>
                        <Text style={{
                            position: 'absolute',
                            top: 4,
                            left: 4,
                            fontStyle: 'italic',
                            color: '#ccc',
                        }}>
                            {`Saved at ${item.timestamp}`}
                        </Text>
                        <Text style={{ color: "#ccc" }} selectable={true}>
                            {item.formattedContent}
                        </Text>
                    </View>
                )}
            />

            <View style={managerStyles.buttonWrapper}>
                <Button
                    title={"Clear saved " + itemTypeKey + "s"}
                    color="#ff5252"
                    onPress={handleClear}
                />
            </View>
        </View>
    );
};