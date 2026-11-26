import AsyncStorage from "@react-native-async-storage/async-storage";
import { SavedCard } from "./components";

// prepend a SavedCard object to an array in AsyncStorage
export async function prependSavedCard(key: string, newCard: SavedCard) {
    try {
        const existingData = await AsyncStorage.getItem(key);
        const existingCards: SavedCard[] = existingData ? JSON.parse(existingData) : [];
        const updatedCards = [newCard, ...existingCards];
        await AsyncStorage.setItem(key, JSON.stringify(updatedCards));
    } catch (e) {
        console.error("Error prepending saved card:", e);
    }
}

// retrieve an array of SavedCard objects from AsyncStorage
export async function getSavedCards(key: string) {
    try {
        const existingData = await AsyncStorage.getItem(key);
        return existingData ? JSON.parse(existingData) : [];
    } catch (e) {
        console.error("Error retrieving saved cards:", e);
        return [];
    }
}

// remove a SavedCard object by id from an array in AsyncStorage
export async function removeSavedCard(key: string, id: string) {
    try {
        const existingData = await AsyncStorage.getItem(key);
        const existingCards: SavedCard[] = existingData ? JSON.parse(existingData) : [];
        const updatedCards = existingCards.filter((card) => card.id !== id);
        await AsyncStorage.setItem(key, JSON.stringify(updatedCards));
    } catch (e) {
        console.error("Error removing saved card:", e);
    }
}

// delete all SavedCard objects from AsyncStorage
export async function clearSavedCards(key: string) {
    try {
        await AsyncStorage.removeItem(key);
    } catch (e) {
        console.error("Error clearing saved cards:", e);
    }
}
