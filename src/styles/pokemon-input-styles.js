import { css } from "lit";

export const pokemonInputStyles = css`

    :host {
        display: block;
        width: 360px;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }

    label {
        text-align: center;
    }

    .search-container {
        display: flex;
        gap: 8px;
    }

    input {
        flex: 1;
        min-width: 0;
        padding: 12px;
        border: 1px solid #e5bd68;
        border-radius: 10px;
        font: inherit;
    }

    button {
        padding: 0 16px;
        border: 1px solid #e5bd68;
        border-radius: 10px;
        background-color: #169acf;
        cursor: pointer;
        transition: background-color 0.3s ease;
    }

    button:hover {
        background-color: #37687c;
    }
`;
