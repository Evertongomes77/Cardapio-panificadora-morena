import {createGlobalStyle} from 'styled-components';




export const GlobalStyles= createGlobalStyle`
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

 body {
        font-family: Arial, sans-serif;
        background-color: #FFF6E7;
        color: #25213A;
        -webkit-font-smoothing: antialiased;
    }

    button,
    input,
    textarea,
    select {
        font: inherit;
    }

    button {
        cursor: pointer;
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    img {
        max-width: 100%;
        display: block;
    }
`

