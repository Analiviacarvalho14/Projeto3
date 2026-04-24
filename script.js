let tarefas = [];
let indiceEditar = -1;

function adicionar() {
    let tarefa = document.getElementById("tarefas").value;

    if (tarefa !== "") {
        if (indiceEditar == -1) {
            tarefas.push(tarefa);
            alert("Tarefa adicionada");
        } else {
            tarefas[indiceEditar] = tarefa;
            indiceEditar = -1; 
            alert("Tarefa atualizada");
        }
        document.getElementById("tarefas").value = "";
        listar(); 
    }
}

function listar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = ""; 
    tarefas.forEach((item, index) => {
        lista.innerHTML += `
        <li>
            ${item}
            <button onClick="editar(${index})">Editar</button>
        </li>
        `;
    });
}

function editar(index) {
    document.getElementById("tarefas").value = tarefas[index];
    indiceEditar = index;
   
}

function remover() {
    let tarefa = document.getElementById("tarefas").value;
    for (let i = 0; i < tarefas.length; i++) {
        if (tarefas[i] === tarefa) {
            tarefas.splice(i, 1);
            alert("Tarefa removida");
            break;
        }
    }
    document.getElementById("tarefas").value = "";
    listar();
}