import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "@/components/components";
import { affinityData, aspectData, desireData, effectData, featureData, nameData, summonData, traitData } from "@/components/data/devilData";
import { useLockableField } from "@/components/helpers";
import { ScrollView, View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function DevilRoller() {
    const names = useLockableField("(" + nameData.name + ")", nameData);
    const traits = useLockableField("(" + traitData.name + ")", traitData);
    const features = useLockableField("(" + featureData.name + ")", featureData);
    const effects = useLockableField("(" + effectData.name + ")", effectData);
    const aspects = useLockableField("(" + aspectData.name + ")", aspectData);
    const affinities = useLockableField("(" + affinityData.name + ")", affinityData);
    const desires = useLockableField("(" + desireData.name + ")", desireData);
    const summons = useLockableField("(" + summonData.name + ")", summonData);

    const fields = {
        names,
        traits,
        features,
        effects,
        aspects,
        affinities,
        desires,
        summons
    };

    const devilCardString: string = `The devil ${names.value} is ${aspects.value} with ${features.value} and has an affinity for ${affinities.value}.` +
    `\n\n${names.value} is ${traits.value} and desires ${desires.value}.` +
    `\n\nLiving souls nearby experience ${effects.value}, and can summon ${summons.value}.`;

    return (
        <View style={styles.textContainer}>
            <RollerControls fields={fields} itemTypeKey="Devil" />
            <View style={styles.container}>
                <Text style={styles.sentence}>
                    The devil <ItemPicker options={names.displayItems} field={names} /> is <ItemPicker options={aspects.displayItems} field={aspects} /> with
                    <ItemPicker options={features.displayItems} field={features} /> and has an affinity for <ItemPicker options={affinities.displayItems} field={affinities} />.
                </Text>
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    {names.value} is <ItemPicker options={traits.displayItems} field={traits} /> and desires
                    <ItemPicker options={desires.displayItems} field={desires} />.
                </Text>
            </View>

            <View style={styles.container}>
                <Text style={styles.sentence}>
                    Living souls nearby experience <ItemPicker options={effects.displayItems} field={effects} />, and can summon
                    <ItemPicker options={summons.displayItems} field={summons} />.
                </Text>
            </View>

            <SavedTextCardManager cardFormat={devilCardString} fields={fields} itemTypeKey="Devil" />
        </View>
    )
}

export default function Devil() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            contentContainerStyle={[
                styles.rollPage,
                { paddingBottom: insets.bottom + 16 }
            ]}        >
            <DevilRoller />
        </ScrollView>
    );
}