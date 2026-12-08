import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "@/components/components";
import { detailData, moodData, propsData, sightsData, smellsData, soundsData, typeData, usageData } from "@/components/data/streetData";
import { useLockableField } from "@/components/helpers";
import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function StreetRoller() {
    const moods = useLockableField("(" + moodData.name + ")", moodData);
    const sights = useLockableField("(" + sightsData.name + ")", sightsData);
    const smells = useLockableField("(" + smellsData.name + ")", smellsData);
    const sounds = useLockableField("(" + soundsData.name + ")", soundsData);
    const usage = useLockableField("(" + usageData.name + ")", usageData);
    const types = useLockableField("(" + typeData.name + ")", typeData);
    const details = useLockableField("(" + detailData.name + ")", detailData);
    const props = useLockableField("(" + propsData.name + ")", propsData);

    const fields = {
        moods,
        sights,
        smells,
        sounds,
        usage,
        types,
        details,
        props
    };

    const streetCardString: string = `The street is a ${moods.value} ${types.value} meant for ${usage.value}.` + 
    `\n\nThere is visible ${sights.value}, the sound of ${sounds.value} can be heard, and the smell of ${smells.value} is present.` +
    `\n\nThe street has ${details.value} and is adorned with ${props.value}.`;

    return (
        <View style={styles.textContainer}>
            <RollerControls fields={fields} itemTypeKey="Street" />
            <View style={styles.container}>
                <Text style={styles.sentence}>
                    The street is a <ItemPicker options={moods.displayItems} field={moods} /> <ItemPicker options={types.displayItems} field={types} /> meant
                    for <ItemPicker options={usage.displayItems} field={usage} />.
                </Text>
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    There is visible <ItemPicker options={sights.displayItems} field={sights} />,
                    the sound of <ItemPicker options={sounds.displayItems} field={sounds} /> can be heard,
                    and the smell of <ItemPicker options={smells.displayItems} field={smells} /> is present.
                </Text>
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    The street has <ItemPicker options={details.displayItems} field={details} /> and is
                    adorned with <ItemPicker options={props.displayItems} field={props} />.
                </Text>
            </View>

            <SavedTextCardManager cardFormat={streetCardString} fields={fields} itemTypeKey="Street" />
        </View>
    )
}

export default function Street() {
    const insets = useSafeAreaInsets();
    return (
        <ScrollView
            style={{ backgroundColor: "#000" }}
            contentContainerStyle={{ backgroundColor: "#000", paddingBottom: insets.bottom + 16 }}
        >
            <StreetRoller />
        </ScrollView>
    )
}