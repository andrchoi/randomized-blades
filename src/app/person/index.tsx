import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ItemPicker, RollerControls, SavedTextCardManager } from "../data/components";
import { useLockableField } from "../data/helpers";
import { fNames, gendersList, genderTable, goalsList, goalsTable, HERITAGES, heritagesList, heritageTable, interestsList, interestsTable, lNames, looksList, looksTable, methodsList, methodsTable, professionsList, professionsTable, quirksList, quirksTable, strangeTraits, styleTable, traitsList, traitsTable } from "./peopleData";

function PersonRoller() {
    const sentenceStyle = [
        styles.sentence,
        { color: "#ccc" },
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

    const personCardString: string =
        `${fields.firstName.value} ${fields.lastName.value} is a(n) ${fields.gender.value} ${fields.heritage.value}, with ${fields.look.value} looks and styles with ${fields.style.value}. ` +
        `${fields.heritage.value === HERITAGES.Tycherosi
            ? `As a Tycherosi, ${fields.firstName.value}'s strange bloodline manifests in: ${fields.strangeTraits.value}. `
            : ""}` +
        `\n\n${fields.firstName.value}'s profession is ${fields.profession.value}, has goals related to ${fields.goals.value} and their preferred method is ${fields.methods.value}. ` +
        `${fields.firstName.value} presents as ${fields.traits.value}, is interested in ${fields.interests.value}, and has/is ${fields.quirks.value}`;

    return (
        <View style={{ width: '90%', alignSelf: 'center' }}>
            <RollerControls fields={fields} itemTypeKey="Person" />

            <View style={styles.container}>
                {ItemPicker(fNames, fields.firstName)}
                {ItemPicker(lNames, fields.lastName)}
            </View>

            <View style={styles.container}>
                <Text style={sentenceStyle}>
                    {fields.firstName.value} {fields.lastName.value} is {ItemPicker(gendersList, fields.gender)} {ItemPicker(heritagesList, fields.heritage)},
                    with {ItemPicker(looksList, fields.look)} looks and styles with {ItemPicker(styleTable, fields.style)}.
                </Text>
                {(fields.heritage.value === HERITAGES.Tycherosi) &&
                    <Text style={sentenceStyle}>
                        As a {HERITAGES.Tycherosi}, {fields.firstName.value}'s strange bloodline manifests in: {ItemPicker(strangeTraits, fields.strangeTraits)}
                    </Text>
                }
            </View>
            <View style={styles.container}>
                <Text style={sentenceStyle}>
                    {fields.firstName.value}'s profession is {ItemPicker(professionsList, fields.profession)},
                    has goals related to {ItemPicker(goalsList, fields.goals)} and their preferred method is {ItemPicker(methodsList, fields.methods)}
                    . {fields.firstName.value} presents as {ItemPicker(traitsList, fields.traits)},
                    is interested in {ItemPicker(interestsList, fields.interests)}, and {ItemPicker(quirksList, fields.quirks)}.
                </Text>
            </View>

            <SavedTextCardManager fields={fields} itemTypeKey="Person" cardFormat={personCardString} />
        </View>
    )
};

export default function Person() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={{ backgroundColor: "#000" }}
            contentContainerStyle={{ backgroundColor: "#000", paddingBottom: insets.bottom + 16 }}
        >
            <PersonRoller />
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