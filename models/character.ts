import { minLength, object, pipe, string, type InferInput } from "valibot";

export const CharacterSchema = object({
    name: pipe(string(), minLength(3)),
    lastName: pipe(string(), minLength(3))
})

export type Character = InferInput<typeof CharacterSchema> & { id: number }

const characters: Map<number, Character> = new Map();

/**
 * Returns all characters currently stored in memory.
 *
 * @returns A list containing every character.
 */
export const getAllCharacters = (): Character[] => {
    return Array.from(characters.values())
}

/**
 * Finds a character by its unique identifier.
 *
 * @param id - Character identifier.
 * @returns The matching character, or undefined when not found.
 */
export const getCharacterById = (id: number): Character | undefined => {
    return characters.get(id)
}

/**
 * Creates a new character with a generated id and stores it.
 *
 * @param character - Character payload to be persisted.
 * @returns The newly created character including its generated id.
 */
export const addCharacter = (character: Character): Character => {

    const newCharacter = {
        ...character,
        id: new Date().getTime(),
    }

    characters.set(newCharacter.id, newCharacter)

    return newCharacter
}

/**
 * Updates an existing character by id.
 *
 * @param id - Identifier of the character to update.
 * @param updatedCharacter - New character data.
 * @returns The updated character, or null when no character exists with that id.
 */
export const updateCharacter = (id: number, updatedCharacter: Character): Character | null => {
    if (!characters.has(id)) {
        console.error(`Character with id: ${id} not found`);
        return null
    }

    characters.set(id, updatedCharacter)
    //If it doens't exists, create it, otherwise replace it
    return updatedCharacter
}

/**
 * Deletes a character by id.
 *
 * @param id - Identifier of the character to remove.
 * @returns True when deleted, false when the character does not exist.
 */
export const deleteCharacter = (id: number): boolean => {
    if(!characters.has(id)){
        console.error(`Character with id: ${id} not found`);
        return false
    }

    characters.delete(id)
    return true
}