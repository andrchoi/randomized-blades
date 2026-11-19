import { Host } from "@expo/ui";
import { StyleSheet, Text, View } from "react-native";
import { itemPicker, RollerControls, SavedTextCardManager } from "../data/components";
import { useLockableField } from "../data/helpers";
import { fNames, gendersList, genderTable, goalsList, goalsTable, HERITAGES, heritagesList, heritageTable, interestsList, interestsTable, lNames, looksList, looksTable, methodsList, methodsTable, professionsList, professionsTable, quirksList, quirksTable, strangeTraits, styleTable, traitsList, traitsTable } from "./npcData";

function NPCRoller() {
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

    let npcCardString =
        <div>
            <strong>{fields.firstName.value} {fields.lastName.value}</strong>
            {" is a(n) "}
            <strong>{fields.gender.value}</strong>
            {" "}
            <strong>{fields.heritage.value}</strong>
            {", with "}
            <strong>{fields.look.value}</strong>
            {" looks and styles with "}
            <strong>{fields.style.value}</strong>
            {". "}
            {fields.heritage.value === HERITAGES.Tycherosi && (
                <>
                    {"As a Tycherosi, "}
                    {fields.firstName.value}
                    {"'s strange bloodline manifests in: "}
                    <strong>{fields.strangeTraits.value}</strong>
                </>
            )}
            <br />
            {fields.firstName.value}
            {"'s profession is "}
            <strong>{fields.profession.value}</strong>
            {", has goals related to "}
            <strong>{fields.goals.value}</strong>
            {" and their preferred method is "}
            <strong>{fields.methods.value}</strong>
            {". " + fields.firstName.value + " presents as "}
            <strong>{fields.traits.value}</strong>
            {", is interested in "}
            <strong>{fields.interests.value}</strong>
            {", and has/is "}
            <strong>{fields.quirks.value}</strong>
        </div>

    return (
        <View style={{ width: '90%', alignSelf: 'center' }}>
            <RollerControls fields={fields} buttonTitle="Roll new NPC" />

            <View style={styles.container}>
                {itemPicker(fNames, fields.firstName)}
                {itemPicker(lNames, fields.lastName)}
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {fields.firstName.value} {fields.lastName.value} is a(n) {itemPicker(gendersList, fields.gender)} {itemPicker(heritagesList, fields.heritage)},
                    with {itemPicker(looksList, fields.look)} looks and styles with {itemPicker(styleTable, fields.style)}.
                </Text>
                {(fields.heritage.value === HERITAGES.Tycherosi) &&
                    <Text style={styles.sentence}>
                        As a {HERITAGES.Tycherosi}, {fields.firstName.value}'s strange bloodline manifests in: {itemPicker(strangeTraits, fields.strangeTraits)}
                    </Text>
                }
            </View>
            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {fields.firstName.value}'s profession is {itemPicker(professionsList, fields.profession)},
                    has goals related to {itemPicker(goalsList, fields.goals)} and their preferred method is {itemPicker(methodsList, fields.methods)}
                    . {fields.firstName.value} presents as {itemPicker(traitsList, fields.traits)}, is interested in {itemPicker(interestsList, fields.interests)},
                    and has/is {itemPicker(quirksList, fields.quirks)}.
                </Text>
            </View>

            <SavedTextCardManager fields={fields} buttonTitle="Save NPC" cardFormat={npcCardString} />
        </View>
    )
};

export default function NPC() {
    return (
        <Host>
            <NPCRoller />
        </Host>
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