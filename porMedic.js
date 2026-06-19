async function pacientesGet() {
    const list = document.getElementById('list')

    const Api = await fetch('https://6a35bc57766b831960f8bcff.mockapi.io/clinica/v1/medico').then((response) => { return response.json() })


    console.log(Api)

    Api.forEach(x => {
        const li = document.createElement('li')

        li.innerHTML = `
        Nome:${x.name}<br>
        CRM:${x.crm}<br>
        Covenio:${x.especialidade}
        `
        list.appendChild(li)

    });

}
pacientesGet()
async function pacientesGetID() {
    const identificador = document.getElementById('alvo').value
    const apresentar = document.getElementById('apresentar')
    const pacientResp = await fetch(`https://6a35bc57766b831960f8bcff.mockapi.io/clinica/v1/medico?crm=${identificador}`).then((response) => { return response.json() })


    /* console.log(pacientResp) */

    if (pacientResp.length == 1) {
        const ap = document.createElement('div')
        ap.innerHTML = `
        <h4>NOME:${pacientResp[0].name}</h4>
        <h4>CRM:${pacientResp[0].crm}</h4>
        <h4>ESPECIALIDADE:${pacientResp[0].especialidade}</h4>
        `

        apresentar.appendChild(ap)

    } else {
        alert('algo de errado nao esta certo')
    }

}
