


import { css } from "lit";

export const pokemonCarStyles = css`

    :host {
        display: block;
    }

    .pokemon-container {
        display: flex;
        align-items: center;
        gap: 20px;
    }

    article {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 360px;
        height: 360px;
        border-radius: 16px;
        border: solid 1px #7046a8;
        background-color: #FFF3B0;
        color: #171329;
        cursor: pointer;
        transition: background-color 1s;
    }

    article:hover {
        background-color: #9e987a;
    }

    img {
        width: 80%;
        height: 80%;
        object-fit: contain;

    }

`
