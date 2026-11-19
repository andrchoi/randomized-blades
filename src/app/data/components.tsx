import { Picker, Switch, Text } from "@expo/ui";
import { Dispatch, ReactElement, SetStateAction, useState } from "react";
import { Button, FlatList, StyleSheet, View } from "react-native";
import { rollOnTable } from "./chance";

interface Field {
    locked: boolean;
    rollTable: any[];
    value: string;
    setValue: (val: string) => void;
    setLocked: (locked: boolean) => void;
}

interface FieldControlProps {
    fields: Record<string, Field>;
    buttonTitle?: string;
    cardFormat?: ReactElement;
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
    buttonTitle = "Roll New"
}: FieldControlProps) {
    const handleRandomize = () => randomizeFields(fields);
    const handleLockAll = () => setFieldLocks(fields, true);
    const handleUnlockAll = () => setFieldLocks(fields, false);

    return (
        <View style={{ alignItems: "center", padding: 20, gap: 10 }}>
            <Button title={"Roll new " + buttonTitle} onPress={handleRandomize} />
            <View style={{ flexDirection: 'row', gap: 10, padding: 20 }}>
                <Button title="Lock All" onPress={handleLockAll} />
                <Button title="Unlock All" onPress={handleUnlockAll} />
            </View>
        </View>
    );
}

export function itemPicker(
    optionList: any[],
    field: {
        value: string;
        setValue: Dispatch<SetStateAction<string>>;
        locked: boolean;
        setLocked: Dispatch<SetStateAction<boolean>>;
    }
) {
    return (
        <View>
            <Picker
                selectedValue={field.value}
                onValueChange={field.setValue}
                enabled={!field.locked}
            >
                {field.value.startsWith("(") && (
                    <Picker.Item label={field.value} value="" />
                )}

                {optionList.map((item, index) => (
                    <Picker.Item key={index} label={item} value={item} />
                ))}
            </Picker>

            <View style={{ flexDirection: "row", alignItems: "center", padding: 5 }}>
                <Switch value={field.locked} onValueChange={field.setLocked} />
                <Text>🔒</Text>
            </View>
        </View>
    );
}


interface SavedCard {
    id: string;
    timestamp: string;
    formattedContent: ReactElement;
}

const generateSavedCard = (fields: Record<string, Field>, cardFormat?: ReactElement): SavedCard => {
    let formattedContent = <div />;

    if (cardFormat) {
        formattedContent = cardFormat
        // formattedContent = cardFormat.replace(/\{([^}]+)\}/g, (match, key) => {
        //     const trimmedKey = key.trim();
        //     const field = fields[trimmedKey];
        //     return field ? (field.value || "(empty)") : match;
        // });
    } else {
        formattedContent = <div>
            {Object.entries(fields)
                .map(([key, field]) => `${key}: ${field.value || "(empty)"}`)
                .join('\n')}
        </div>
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
    buttonTitle = "Roll New",
    cardFormat
}: FieldControlProps) {
    const [savedCards, setSavedCards] = useState<SavedCard[]>([]);

    const handleSave = () => {
        const newCard = generateSavedCard(fields, cardFormat);
        setSavedCards((prevCards) => [newCard, ...prevCards]);
    };

    const handleDelete = (id: string) => {
        removeCardById(id, setSavedCards);
    };

    const styles = StyleSheet.create({
        container: {
            width: '100%',
        },
        buttonWrapper: {
            alignSelf: 'center',
            marginBottom: 10,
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
        <View style={styles.container}>
            <View style={styles.buttonWrapper}>
                <Button title={buttonTitle} onPress={handleSave} />
            </View>

            <FlatList
                data={savedCards}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.deleteButtonWrapper}>
                            <Button title="✕" color="#ff5252" onPress={() => handleDelete(item.id)} />
                        </View>
                        <i style={{ position: 'absolute', top: 4, left: 4 }}>
                            {`Saved at ${item.timestamp}`}
                        </i>
                        {item.formattedContent}
                    </View>
                )}
            />
        </View>
    );
};