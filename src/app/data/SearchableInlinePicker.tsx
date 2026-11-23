import { Host, Switch } from '@expo/ui';
import React, { Dispatch, SetStateAction, useMemo, useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export interface SearchableInlinePickerProps {
    optionList: string[];
    field: {
        value: string;
        setValue: Dispatch<SetStateAction<string>>;
        locked: boolean;
        setLocked: Dispatch<SetStateAction<boolean>>;
    };
    placeholder?: string;
    maxDropdownHeight?: number;
}

export default function SearchableInlinePicker({
    optionList,
    field,
    placeholder = 'Search or select...',
    maxDropdownHeight = 200,
}: SearchableInlinePickerProps) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [inputHeight, setInputHeight] = useState(44);

    const isOpen = open && !field.locked;

    const filteredOptions = useMemo(() => {
        const q = query.trim().toLowerCase();
        return q ? optionList.filter((item) => item.toLowerCase().includes(q)) : optionList;
    }, [optionList, query]);

    const handleSelect = (item: string) => {
        field.setValue(item);
        setQuery('');
        setOpen(false);
    };

    return (
        <View>
            <TextInput
                style={[styles.input, field.locked && styles.inputLocked]}
                editable={!field.locked}
                placeholder={field.value || placeholder}
                value={isOpen ? query : field.value}
                onLayout={(e) => setInputHeight(e.nativeEvent.layout.height || 44)}
                onFocus={() => {
                    setQuery('');
                    setOpen(true);
                }}
                onChangeText={(text) => {
                    setQuery(text);
                    setOpen(true);
                }}
                onBlur={() => {
                    setTimeout(() => setOpen(false), 100);
                }}
                spellCheck={false}
                autoCorrect={false}
                autoCapitalize="none"
            />
            <View style={styles.lockControl}>
                <Host matchContents>
                    <Switch
                        value={field.locked}
                        onValueChange={field.setLocked}
                    />
                </Host>
                <Text style={styles.lockIcon}>🔒</Text>
            </View>

            {isOpen && (
                // TODO: Other elements overlap
                <View
                    style={[
                        styles.dropdown,
                        { top: inputHeight + 4, maxHeight: maxDropdownHeight },
                    ]}
                >
                    <FlatList
                        data={filteredOptions}
                        keyExtractor={(item, i) => `${item}-${i}`}
                        keyboardShouldPersistTaps="always"
                        nestedScrollEnabled
                        ListEmptyComponent={<Text style={styles.emptyText}>No matching items</Text>}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                activeOpacity={0.7}
                                onPress={() => handleSelect(item)}
                                style={[styles.row, item === field.value && styles.selectedRow]}
                            >
                                <Text style={styles.rowLabel}>{item}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    lockControl: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        padding: 5,
    },
    lockIcon: {
        marginLeft: 6,
        fontSize: 16,
    },
    container: {
        width: '100%',
        position: 'relative',
        zIndex: 999,
        elevation: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        backgroundColor: '#fff',
        color: '#0f172a',
    },
    inputLocked: {
        backgroundColor: '#f1f5f9',
        color: '#64748b',
        borderColor: '#e2e8f0',
    },
    dropdown: {
        position: 'absolute',
        left: 0,
        right: 0,
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderRadius: 8,
        backgroundColor: '#fff',
        overflow: 'hidden',
        zIndex: 1000,
        elevation: 1000,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
    },
    row: {
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#e2e8f0',
    },
    selectedRow: {
        backgroundColor: '#eff6ff',
    },
    rowLabel: {
        fontSize: 15,
        color: '#0f172a',
    },
    emptyText: {
        padding: 12,
        color: '#64748b',
        fontStyle: 'italic',
    },
});