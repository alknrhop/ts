const body = document.body;
const header = document.createElement("header");
body.prepend(header);

header.innerHTML = `
    <h1>OVERSKRIFT! </h1>
`

const footer = document.createElement("footer");
body.appendChild(footer);

footer.innerHTML = `
    Footer
`