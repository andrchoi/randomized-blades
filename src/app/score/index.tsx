import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "@/components/components";
import { connectionData, factionsData, GHOST_PROVIDER, goalProvidersData, goalProvidersGhostsData, goalTypesData, twistData, workTypesData } from "@/components/data/scoreData";
import { useLockableField } from "@/components/helpers";
import { ScrollView, View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function ScoreRoller() {

    const fields = {
        goalTypes: useLockableField("(" + goalTypesData.name + ")", goalTypesData),
        goalProviders: useLockableField("(" + goalProvidersData.name + ")", goalProvidersData),
        goalProvidersGhosts: useLockableField("(" + goalProvidersGhostsData.name + ")", goalProvidersGhostsData),
        connection: useLockableField("(" + connectionData.name + ")", connectionData),
        twist: useLockableField("(" + twistData.name + ")", twistData),
        factions: useLockableField("(" + factionsData.name + ")", factionsData),
        workTypes: useLockableField("(" + workTypesData.name + ")", workTypesData)
    };

    const scoreCardString: string = `The ${fields.goalTypes.value} is ${fields.goalProviders.value}` +
        `${fields.goalProviders.value === GHOST_PROVIDER ? ` ${fields.goalProvidersGhosts.value}` : ""},` +
        ` and is connected to ${fields.connection.value}.` +
        `\n\nThis work involves ${fields.workTypes.value} and ${fields.factions.value}. There is a hidden twist: ${fields.twist.value}.`;

    return (
        <View style={styles.textContainer}>
            <RollerControls fields={fields} itemTypeKey="Score" />
            <View style={styles.container}>
                <Text style={styles.sentence}>
                    The <ItemPicker options={fields.goalTypes.displayItems} field={fields.goalTypes} /> is <ItemPicker options={fields.goalProviders.displayItems} field={fields.goalProviders} />
                    {(fields.goalProviders.value === GHOST_PROVIDER) &&
                        <ItemPicker options={fields.goalProvidersGhosts.displayItems} field={fields.goalProvidersGhosts} />
                    }
                    , and is connected to <ItemPicker options={fields.connection.displayItems} field={fields.connection} />.
                </Text>
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    This work involves <ItemPicker options={fields.workTypes.displayItems} field={fields.workTypes} /> and
                    <ItemPicker options={fields.factions.displayItems} field={fields.factions} />. There is a hidden twist: <ItemPicker options={fields.twist.displayItems} field={fields.twist} />.
                </Text>
            </View>

            <SavedTextCardManager cardFormat={scoreCardString} fields={fields} itemTypeKey="Score" />
        </View>
    );
}

export default function Score() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            contentContainerStyle={[
                styles.rollPage,
                { paddingBottom: insets.bottom + 16 }
            ]}        >
            <ScoreRoller />
        </ScrollView>
    );
}