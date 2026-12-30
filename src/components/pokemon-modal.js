import { LitElement, html } from "lit";
import { pokemonModalStyles } from "../styles/pokemon-modal-styles";

export class PokemonModal extends LitElement {

    static styles = pokemonModalStyles;

    static properties = {
        pokemon: { type: Object }
    }


    constructor() {
        super();
        this.pokemon = null;
    }

    closeModal() {
        this.dispatchEvent(
            new CustomEvent("close-modal", {
                bubles: true,
                composed: true,
            })
        );
    }

    render() {
        if (!this.pokemon) {
            return html `<p>No hay pokemon seleccionado</p>`
        }
        return html `
            <section class="modal" role="dialog">
                <h2 id="modal-titulo">Detalles del Pokémon</h2>
                <p>Habilidad: ${this.pokemon.abilities[0].ability.name}</p>
                <p>Especie: ${this.pokemon.species.name}</p>
                <p>Experiencia: ${this.pokemon.base_experience}</p>
                <button type="button" @click=${this.closeModal}>Cerrar</button>
            </section>
        `
        
    }
}

customElements.define("pokemon-modal", PokemonModal);