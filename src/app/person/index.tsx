import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "../data/components";
import { useLockableField } from "../data/helpers";
import { fNames, gendersList, genderTable, goalsList, goalsTable, HERITAGES, heritagesList, heritageTable, interestsList, interestsTable, lNames, looksList, looksTable, methodsList, methodsTable, professionsList, professionsTable, quirksList, quirksTable, strangeTraits, styleTable, traitsList, traitsTable } from "./peopleData";

function PersonRoller() {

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
        `${fields.firstName.value} ${fields.lastName.value} is ${fields.gender.value} ${fields.heritage.value}, with ${fields.look.value} looks and styles with ${fields.style.value}. ` +
        `${fields.heritage.value === HERITAGES.Tycherosi
            ? `As a Tycherosi, ${fields.firstName.value}'s strange bloodline manifests in: ${fields.strangeTraits.value}. `
            : ""}` +
        `\n\n${fields.firstName.value}'s profession is ${fields.profession.value}, has goals related to ${fields.goals.value} and their preferred method is ${fields.methods.value}. ` +
        `${fields.firstName.value} presents as ${fields.traits.value}, is interested in ${fields.interests.value}, and ${fields.quirks.value}`;

    return (
        <View style={{ width: '90%', alignSelf: 'center' }}>
            <RollerControls fields={fields} itemTypeKey="Person" />

            <View style={styles.container}>
                <ItemPicker options={fNames} field={fields.firstName} />
                <ItemPicker options={lNames} field={fields.lastName} />
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {fields.firstName.value} {fields.lastName.value} is <ItemPicker options={gendersList} field={fields.gender} /> <ItemPicker options={heritagesList} field={fields.heritage} />,
                    with <ItemPicker options={looksList} field={fields.look} /> looks and styles with <ItemPicker options={styleTable} field={fields.style} />.
                </Text>
                {(fields.heritage.value === HERITAGES.Tycherosi) &&
                    <Text style={styles.sentence}>
                        As a {HERITAGES.Tycherosi}, {fields.firstName.value}'s strange bloodline manifests in: <ItemPicker options={strangeTraits} field={fields.strangeTraits} />
                    </Text>
                }
            </View>
            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {fields.firstName.value}'s profession is <ItemPicker options={professionsList} field={fields.profession} />,
                    has goals related to <ItemPicker options={goalsList} field={fields.goals} /> and their preferred method is <ItemPicker options={methodsList} field={fields.methods} />
                    . {fields.firstName.value} presents as <ItemPicker options={traitsList} field={fields.traits} />,
                    is interested in <ItemPicker options={interestsList} field={fields.interests} />, and <ItemPicker options={quirksList} field={fields.quirks} />.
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