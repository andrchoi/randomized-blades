import { ScrollView, View, Text } from "react-native";
import { ItemPicker, RollerControls, SavedTextCardManager, styles } from "../../components/components";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLockableField } from "../../components/helpers";
import { buildingDetailData, commonBuildingData, materialData, otherDetailData, rareBuildingData, itemData } from "../../components/data/buildingData";

function BuildingRoller() {
    const materials = useLockableField("(" + materialData.name + ")", materialData);
    const details = useLockableField("(" + buildingDetailData.name + ")", buildingDetailData);
    const useCommon = useLockableField("(" + commonBuildingData.name + ")", commonBuildingData);
    const useRare = useLockableField("(" + rareBuildingData.name + ")", rareBuildingData);
    const otherDetails = useLockableField("(" + otherDetailData.name + ")", otherDetailData);
    const item1 = useLockableField("(" + itemData.name + ")", itemData);
    const item2 = useLockableField("(" + itemData.name + ")", itemData);

    const fields = {
        materials,
        details,
        useCommon,
        useRare,
        otherDetails,
        item1,
        item2
    };

    const buildingCardString: string = 
        `The building is constructed from ${materials.value} with ${details.value}. ` +
        `If common, its use is a ${useCommon.value}; if rare, its use is a ${useRare.value}.` +
        `\n\nA notable detail is ${otherDetails.value}, and around it are ${item1.value} and ${item2.value}.`;

    return (
        <View style={styles.textContainer}>
            <RollerControls fields={fields} itemTypeKey="Building" />
            <Text style={styles.sentence}>
                The Building is constructed from
                <ItemPicker options={materialData.displayItmes} field={materials} /> with <ItemPicker options={buildingDetailData.displayItmes} field={details} />.
                If common, its use is a <ItemPicker options={commonBuildingData.displayItmes} field={useCommon} />;
                if rare, its use is a <ItemPicker options={rareBuildingData.displayItmes} field={useRare} />.
            </Text>
            <Text style={styles.sentence}>
                A notable detail is <ItemPicker options={otherDetailData.displayItmes} field={otherDetails} />,
                and around it are <ItemPicker options={itemData.displayItmes} field={item1} /> and <ItemPicker options={itemData.displayItmes} field={item2} />.
            </Text>

            <SavedTextCardManager
                cardFormat={buildingCardString} fields={fields} itemTypeKey="Building" />
        </View>
    )
}

export default function Building() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            style={{ backgroundColor: "#000" }}
            contentContainerStyle={{ backgroundColor: "#000", paddingBottom: insets.bottom + 16 }}
        >
            <BuildingRoller />
        </ScrollView>
    );
}