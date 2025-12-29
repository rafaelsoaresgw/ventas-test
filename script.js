// script.js
function abrirCheckoutSimulado() {
    document.getElementById('modal-checkout').style.display = 'flex';
}

function fecharCheckout() {
    document.getElementById('modal-checkout').style.display = 'none';
}

function processarPedido() {
    const nome = document.getElementById('nome-cliente').value;
    const email = document.getElementById('email-cliente').value;
    const endereco = document.getElementById('end-cliente').value;

    if(!nome || !endereco || !email) {
        alert("Preencha todos os campos para simular o pedido!");
        return;
    }

    const pedido = {
        id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
        nome: nome,
        email: email,
        endereco: endereco,
        data: new Date().toLocaleDateString('pt-BR'),
        status: "Pago"
    };

    adicionarAoDashboard(pedido);
    fecharCheckout();
    
    // Limpa os campos
    document.getElementById('nome-cliente').value = '';
    document.getElementById('email-cliente').value = '';
    document.getElementById('end-cliente').value = '';
}

function adicionarAoDashboard(p) {
    const container = document.getElementById('lista-pedidos');
    const msgVazio = document.getElementById('vazio-msg');
    
    if(msgVazio) msgVazio.style.display = 'none';

    const tr = document.createElement('tr');
    tr.className = "hover:bg-white/5 transition-colors border-l-4 border-cyan-500 bg-cyan-500/5 animate-in fade-in slide-in-from-right-4 duration-500";
    tr.innerHTML = `
        <td class="p-6 font-mono text-cyan-400 text-sm">${p.id}</td>
        <td class="p-6">
            <div class="font-bold text-sm">${p.nome}</div>
            <div class="text-[10px] text-gray-500">${p.email}</div>
        </td>
        <td class="p-6 text-xs text-gray-400 max-w-[200px] truncate">${p.endereco}</td>
        <td class="p-6">
            <span class="bg-green-500/20 text-green-400 text-[10px] px-2 py-1 rounded font-black uppercase tracking-tighter">PAGO</span>
        </td>
        <td class="p-6 text-right">
            <button class="bg-white text-black text-[10px] font-black px-4 py-2 rounded-lg hover:bg-cyan-400 transition-colors uppercase">
                Enviar
            </button>
        </td>
    `;
    container.prepend(tr);
}