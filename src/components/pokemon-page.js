import { html, LitElement } from "lit";
import { getPokemon } from "../service/pokemon-service.js";
import "./pokemon-card.js"
import { pokemonPageStyles } from "../styles/pokemon-page-styles.js";

export class PokemonPage extends LitElement {

    static styles = pokemonPageStyles;

    static properties = {
        pokemon: { type: Object },
        loading: { type: Boolean },
        error: { type: String }
    }
    
    constructor() {
        super();
        this.pokemon = null;
    }

    async getRandomPokemon() {
        try {
            this.loading = true;
            const randomId = Math.floor(Math.random() * 150) + 1;
            this.pokemon = await getPokemon(randomId);
            this.loading = false;
        } catch (error) {
            this.error = error;
            this.loading = false;
        }
            
    }

    renderPokemon() {
        if (this.loading) {
            return html`<p>Cargando pokemones...</p>`
        } else if (this.error) {
            return html`<p>Hubo un error al obtener el pokemon</p>`
        } else if (!this.pokemon) {
            return html`<p>Haz clic en el botón para descubrir un Pokémon.</p>`;
        }
        return html `<pokemon-card .pokemon=${this.pokemon}></pokemon-card>`
    }


    render() {
        return html`
            <main class="pokemon-page">
                <h1>
                    ¡La Pokébola está lista!<br />
                    Descubre qué Pokémon te espera.
                </h1>
                ${this.renderPokemon()}
                <button type="button" @click=${this.getRandomPokemon}>Click</button>
            </main> 
        
        `;
    }  
            
}
        


customElements.define("pokemon-page", PokemonPage);