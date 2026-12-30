import { css } from "lit";

export const pokemonModalStyles = css`


section {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background-color: #302744;
    color: #fff8e7;
    border: 1px solid #e5bd68;
    border-radius: 24px;
    padding: 10px;
    font-family: var(--special-font-family, Georgia, serif);
}

h2 {
  color: #e5bd68;
}

button {
    color: #171329;
    width: 100px;
    cursor: pointer;
    background-color: #e5bd68;
}

button:hover {
    background-color: #f3d48c;
}
`