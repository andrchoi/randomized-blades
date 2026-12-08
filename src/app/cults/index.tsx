import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "@/components/components";
import { nameData, practiceData } from "@/components/data/cultData";
import { useLockableField } from "@/components/helpers";
import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function CultRoller() {
    const cultName = useLockableField("(Cult Name)", nameData);
    const practice = useLockableField("(Cult Practice)", practiceData);

    const fields = {
        cultName,
        practice
    };

    const cultCardString: string = `${cultName.value} practices ${practice.value}.`;

    return (
        <View style={styles.textContainer}>
            <RollerControls fields={fields} itemTypeKey="Cult" />
            <Text style={styles.sentence}>
                <ItemPicker options={nameData.displayItems} field={cultName} /> practices
                <ItemPicker options={practiceData.displayItems} field={practice} />.
            </Text>

            <SavedTextCardManager fields={fields} cardFormat={cultCardString} itemTypeKey="Cult" />
        </View>
    );
}

export default function Cult() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            contentContainerStyle={[
                styles.rollPage,
                { paddingBottom: insets.bottom + 16 }
            ]}        >
            <CultRoller />
        </ScrollView>
    );
}