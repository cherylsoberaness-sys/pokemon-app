import { html, LitElement } from "lit";
import { pokemonInputStyles } from "../styles/pokemon-input-styles.js";

export class PokemonInput extends LitElement {

    static styles = pokemonInputStyles;

    handleSubmit(event) {
        event.preventDefault();
        const name = new FormData(event.currentTarget).get("pokemon").trim();

        this.dispatchEvent(new CustomEvent("search-pokemon", {
            detail: { name },
            bubbles: true,
            composed: true
        }));
    }

    render() {
        return html`
            <form @submit=${this.handleSubmit}>
                <label for="pokemon-name">Busca un Pokémon por nombre</label>
                <div class="search-container">
                    <input
                        id="pokemon-name"
                        name="pokemon"
                        type="text"
                        required
                    />
                    <button type="submit">Buscar</button>
                </div>
            </form>
        `;
    }
}

customElements.define("pokemon-input", PokemonInput);