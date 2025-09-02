const lista = document.getElementById('lista')
const resumo = document.getElementById('resumo')
const descInput = document.getElementById('desc')
const valorInput = document.getElementById('valor')
const addBtn = document.getElementById('addBtn')

let contas = []
let editIndex = null

function atualizar() {
  lista.innerHTML = ''
  // iterando a lista
  contas.forEach((c, i) => {
    const li = document.createElement('li')
    li.textContent = `${c.descricao} - R$ ${c.valor}`
    
    const btnEditar = document.createElement('button')
    btnEditar.textContent = 'Editar'
    btnEditar.onclick = () => editar(i)
    
    const btnExcluir = document.createElement('button')
    btnExcluir.textContent = 'Excluir'
    // arrow function chamando a funcao excluir e passando o index
    btnExcluir.onclick = () => excluir(i)
    
    li.appendChild(btnExcluir)
    li.appendChild(btnEditar)
    lista.appendChild(li)
  })
  
  const total = contas.reduce((s, c) => s + Number(c.valor), 0)
  resumo.textContent = `Conta(s): ${contas.length} - Total R$ ${total}`
}

// criar o botao editar
addBtn.onclick = () => {
  const descricao = descInput.value.trim()
  const valor = valorInput.value.trim()
  if (!descricao || !valor) return
  
  if (editIndex !== null) {
    contas[editIndex] = { descricao, valor: Number(valor) }
    editIndex = null
    addBtn.textContent = 'Adicionar'
  } else {
    contas.push({ descricao, valor: Number(valor) })
  }
  descInput.value = ''
  valorInput.value = ''
  atualizar()
}

function editar(i) {
  descInput.value = contas[i].descricao
  valorInput.value = contas[i].valor
  editIndex = i
  addBtn.textContent = 'Salvar'
}

function excluir(i) {
  contas.splice(i, 1)
  atualizar()
}

atualizar()
