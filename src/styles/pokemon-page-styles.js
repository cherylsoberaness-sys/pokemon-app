import { css } from "lit";

export const pokemonPageStyles = css`

    :host {
        display: block;
        padding: 32px;
        min-height: 100vh;
        background-color: #171329;
        color:  #e5bd68;

        --special-font-family: Georgia, serif;

        font-family: Georgia, serif;
    }

    .pokemon-page {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 20px;
    }
    h1 {
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: center;
    }

    button {
        width: 360px;
        height: 50px;
        border:  1px solid #e5bd68;
        border-radius: 10px;
        background-color: #169acf;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }

    button:hover {
        background-color: #37687c;
    }

`