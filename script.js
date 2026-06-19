async function pacientesGet() {
    const list = document.getElementById('list')

    const Api = await fetch('https://6a35bc57766b831960f8bcff.mockapi.io/clinica/v1/pacientes').then((response) => { return response.json() })


    console.log(Api)

    Api.forEach(x => {
        const li = document.createElement('li')

        li.innerHTML = `
        Nome:${x.name}<br>
        CPF:${x.cpf}<br>
        Covenio:${x.convenio}
        `
        list.appendChild(li)

    });

}
pacientesGet()
async function pacientesGetID() {
    const identificador = document.getElementById('alvo').value
    const apresentar = document.getElementById('apresentar')
    const pacientResp = await fetch(`https://6a35bc57766b831960f8bcff.mockapi.io/clinica/v1/pacientes?id=${identificador}`).then((response) => { return response.json() })


    /* console.log(pacientResp) */

    if (pacientResp.length == 1) {
        const ap = document.createElement('div')
        ap.innerHTML = `
        <h4>Nome:${pacientResp[0].name}</h4>
        <h4>CPF:${pacientResp[0].cpf}</h4>
        <h4>Covenio:${pacientResp[0].convenio}</h4>
        `

        apresentar.appendChild(ap)

    } else {
        alert('algo de errado nao esta certo')
    }

}

//desafios consultar por id
//desafios consultar por nome