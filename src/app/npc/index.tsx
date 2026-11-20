import { ScrollView, StyleSheet, Text, useColorScheme, View } from "react-native";
import { itemPicker, RollerControls, SavedTextCardManager } from "../data/components";
import { useLockableField } from "../data/helpers";
import { fNames, gendersList, genderTable, goalsList, goalsTable, HERITAGES, heritagesList, heritageTable, interestsList, interestsTable, lNames, looksList, looksTable, methodsList, methodsTable, professionsList, professionsTable, quirksList, quirksTable, strangeTraits, styleTable, traitsList, traitsTable } from "./npcData";

function NPCRoller() {
    const colorScheme = useColorScheme();
    const sentenceStyle = [
        styles.sentence,
        { color: colorScheme === "dark" ? "#fff" : "#000" },
    ];

    const fields = {
        firstName: { ...useLockableField("(Name)"), rollTable: fNames },
        lastName: { ...useLockableField("(Family Name)"), rollTable: lNames },
        heritage: { ...useLockableField("(Heritage)"), rollTable: heritageTable },
        gender: { ...useLockableField("(Gender)"), rollTable: genderTable },
        look: { ...useLockableField("(Look)"), rollTable: looksTable },
        style: { ...useLockableField("(Style)"), rollTable: styleTable },
        strangeTraits: { ...useLockableField("(Demonic Trait)"), rollTable: strangeTraits },
        profession: { ...useLockableField("(Profession)"), rollTable: professionsTable },
        goals: { ...useLockableField("(Goal)"), rollTable: goalsTable },
        methods: { ...useLockableField("(Method)"), rollTable: methodsTable },
        traits: { ...useLockableField("(Trait)"), rollTable: traitsTable },
        interests: { ...useLockableField("(Interest)"), rollTable: interestsTable },
        quirks: { ...useLockableField("(Quirk)"), rollTable: quirksTable }
    };

    const npcCardString: string =
        `${fields.firstName.value} ${fields.lastName.value} is a(n) ${fields.gender.value} ${fields.heritage.value}, with ${fields.look.value} looks and styles with ${fields.style.value}. ` +
        `${fields.heritage.value === HERITAGES.Tycherosi
            ? `As a Tycherosi, ${fields.firstName.value}'s strange bloodline manifests in: ${fields.strangeTraits.value}. `
            : ""}` +
        `\n\n${fields.firstName.value}'s profession is ${fields.profession.value}, has goals related to ${fields.goals.value} and their preferred method is ${fields.methods.value}. ` +
        `${fields.firstName.value} presents as ${fields.traits.value}, is interested in ${fields.interests.value}, and has/is ${fields.quirks.value}`;

    return (
        <View style={{ width: '90%', alignSelf: 'center', paddingBottom: '5em' }}>
            <RollerControls fields={fields} itemTypeKey="NPC" />

            <View style={styles.container}>
                {itemPicker(fNames, fields.firstName)}
                {itemPicker(lNames, fields.lastName)}
            </View>

            <View style={styles.container}>
                <Text style={sentenceStyle}>
                    {fields.firstName.value} {fields.lastName.value} is a(n) {itemPicker(gendersList, fields.gender)} {itemPicker(heritagesList, fields.heritage)},
                    with {itemPicker(looksList, fields.look)} looks and styles with {itemPicker(styleTable, fields.style)}.
                </Text>
                {(fields.heritage.value === HERITAGES.Tycherosi) &&
                    <Text style={sentenceStyle}>
                        As a {HERITAGES.Tycherosi}, {fields.firstName.value}'s strange bloodline manifests in: {itemPicker(strangeTraits, fields.strangeTraits)}
                    </Text>
                }
            </View>
            <View style={styles.container}>
                <Text style={sentenceStyle}>
                    {fields.firstName.value}'s profession is {itemPicker(professionsList, fields.profession)},
                    has goals related to {itemPicker(goalsList, fields.goals)} and their preferred method is {itemPicker(methodsList, fields.methods)}
                    . {fields.firstName.value} presents as {itemPicker(traitsList, fields.traits)}, is interested in {itemPicker(interestsList, fields.interests)},
                    and has/is {itemPicker(quirksList, fields.quirks)}.
                </Text>
            </View>

            <SavedTextCardManager fields={fields} itemTypeKey="NPC" cardFormat={npcCardString} />
        </View>
    )
};

export default function NPC() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <ScrollView
            style={{ backgroundColor: isDark ? "#000" : "#fff" }}
            contentContainerStyle={{ backgroundColor: isDark ? "#000" : "#fff" }}
        >
            <NPCRoller />
        </ScrollView>
    )
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        padding: 20,
        gap: 6,
    },
    sentence: {
        fontSize: 18,
    },
});