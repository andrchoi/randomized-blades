import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "../../components/components";
import { useLockableField } from "../../components/helpers";
import {
    firstNameData,
    genderData,
    goalsData,
    heritageData,
    HERITAGES,
    interestsData,
    lastNameData,
    lookData,
    methodsData,
    professionData,
    quirksData,
    strangeTraitsData,
    styleData,
    traitsData
} from "../../components/data/peopleData";

function PersonRoller() {

    const fields = {
        firstName: useLockableField("(Name)", firstNameData),
        lastName: useLockableField("(Family Name)", lastNameData),
        heritage: useLockableField("(Heritage)", heritageData),
        gender: useLockableField("(Gender)", genderData),
        look: useLockableField("(Look)", lookData),
        style: useLockableField("(Style)", styleData),
        strangeTraits: useLockableField("(Demonic Trait)", strangeTraitsData),
        profession: useLockableField("(Profession)", professionData),
        goals: useLockableField("(Goal)", goalsData),
        methods: useLockableField("(Method)", methodsData),
        traits: useLockableField("(Trait)", traitsData),
        interests: useLockableField("(Interest)", interestsData),
        quirks: useLockableField("(Quirk)", quirksData)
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
                <ItemPicker options={firstNameData.displayItmes} field={fields.firstName} />
                <ItemPicker options={lastNameData.displayItmes} field={fields.lastName} />
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {fields.firstName.value} {fields.lastName.value} is <ItemPicker options={genderData.displayItmes} field={fields.gender} /> <ItemPicker options={heritageData.displayItmes} field={fields.heritage} />,
                    with <ItemPicker options={lookData.displayItmes} field={fields.look} /> looks and styles with <ItemPicker options={styleData.displayItmes} field={fields.style} />.
                </Text>
                {(fields.heritage.value === HERITAGES.Tycherosi) &&
                    <Text style={styles.sentence}>
                        As a {HERITAGES.Tycherosi}, {fields.firstName.value}
                        {"'"}s strange bloodline manifests in: <ItemPicker options={strangeTraitsData.displayItmes} field={fields.strangeTraits} />
                    </Text>
                }
            </View>
            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {fields.firstName.value}
                    {"'"}s profession is <ItemPicker options={professionData.displayItmes} field={fields.profession} />,
                    has goals related to <ItemPicker options={goalsData.displayItmes} field={fields.goals} /> and their preferred method is <ItemPicker options={methodsData.displayItmes} field={fields.methods} />
                    . {fields.firstName.value} presents as <ItemPicker options={traitsData.displayItmes} field={fields.traits} />,
                    is interested in <ItemPicker options={interestsData.displayItmes} field={fields.interests} />, and <ItemPicker options={quirksData.displayItmes} field={fields.quirks} />.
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