import { LitElement, html } from "lit";
import "./pokemon-modal.js"
import { pokemonCarStyles } from "../styles/pokemon-card-styles.js";


export class PokemonCard extends LitElement {

    static styles = pokemonCarStyles

    static properties = {
        pokemon: { type: Object },
        error: { type: String },
        isOpen: {
            state: true
        }
    }

    constructor() {
        super();
        this.pokemon = null;
        this.isOpen = false;
    }

    openModal() {
        this.isOpen = true;
    }

    handleCloseModal() {
        this.isOpen = false;
    }

    render() {
        const name = this.pokemon.name;
        const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1)

        return html`
            <div class="pokemon-container">
                <article @click=${this.openModal}>
                    <img src=${this.pokemon.sprites.front_default} alt=${this.pokemon.name}></img>
                    <h1>${capitalizedName}</h1>
                </article>
                ${this.isOpen ? html ` <pokemon-modal .pokemon=${this.pokemon} @close-modal=${this.handleCloseModal}></pokemon-modal>` :  ""}
            </div>
            `
        
    }
}

customElements.define("pokemon-card", PokemonCard);