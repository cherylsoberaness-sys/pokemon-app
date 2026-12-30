

export async function getPokemon(param) {
    
    try {
        const URL = `https://pokeapi.co/api/v2/pokemon/${param}`;
    
        const response = await fetch(URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve users");
        }

        const pokemon = await response.json();
        return pokemon;

    } catch (error) {
        throw new Error(`Error: ${error}. Unable to retrieve data`);
    }
    
}