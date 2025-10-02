// Dados do sistema
let times = [];
let jogadores = [];
let jogos = [];
let transferencias = [];

// Estado do modal atual
let editingId = null;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    carregarDadosExemplo();
    configurarNavegacao();
    atualizarEstatisticasGerais();
    carregarDashboard();
    carregarTimes();
    carregarJogadores();
    carregarJogos();
    carregarClassificacao();
    carregarTransferencias();
    carregarEstatisticas();
});

// Navegação
function configurarNavegacao() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.dataset.section;
            mostrarSecao(section);
            
            // Atualizar link ativo
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function mostrarSecao(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// Dados de exemplo
function carregarDadosExemplo() {
    times = [
        {
            id: '1',
            nome: 'Flamengo',
            cidade: 'Rio de Janeiro',
            estadio: 'Maracanã',
            fundacao: 1895,
            tecnico: 'Tite',
            pontos: 45,
            vitorias: 14,
            empates: 3,
            derrotas: 2,
            golsFeitos: 42,
            golsSofridos: 18,
            jogos: 19
        },
        {
            id: '2',
            nome: 'Palmeiras',
            cidade: 'São Paulo',
            estadio: 'Allianz Parque',
            fundacao: 1914,
            tecnico: 'Abel Ferreira',
            pontos: 43,
            vitorias: 13,
            empates: 4,
            derrotas: 2,
            golsFeitos: 38,
            golsSofridos: 15,
            jogos: 19
        },
        {
            id: '3',
            nome: 'São Paulo',
            cidade: 'São Paulo',
            estadio: 'Morumbi',
            fundacao: 1930,
            tecnico: 'Luis Zubeldía',
            pontos: 38,
            vitorias: 11,
            empates: 5,
            derrotas: 3,
            golsFeitos: 35,
            golsSofridos: 20,
            jogos: 19
        }
    ];

    jogadores = [
        {
            id: '1',
            nome: 'Gabriel Barbosa',
            posicao: 'Atacante',
            idade: 27,
            timeId: '1',
            gols: 18,
            assistencias: 8,
            cartaoAmarelo: 3,
            cartaoVermelho: 0,
            jogos: 25
        },
        {
            id: '2',
            nome: 'Dudu',
            posicao: 'Meio-campo',
            idade: 29,
            timeId: '2',
            gols: 12,
            assistencias: 15,
            cartaoAmarelo: 5,
            cartaoVermelho: 1,
            jogos: 23
        },
        {
            id: '3',
            nome: 'Calleri',
            posicao: 'Atacante',
            idade: 30,
            timeId: '3',
            gols: 15,
            assistencias: 4,
            cartaoAmarelo: 2,
            cartaoVermelho: 0,
            jogos: 20
        }
    ];

    jogos = [
        {
            id: '1',
            timeCasaId: '1',
            timeVisitanteId: '2',
            data: '2025-10-15',
            horario: '16:00',
            local: 'Maracanã - Rio de Janeiro',
            rodada: 12,
            status: 'Agendado',
            youtube: 'https://youtube.com/live/exemplo1'
        },
        {
            id: '2',
            timeCasaId: '2',
            timeVisitanteId: '3',
            data: '2025-10-10',
            horario: '18:30',
            local: 'Allianz Parque - São Paulo',
            rodada: 11,
            placarCasa: 2,
            placarVisitante: 1,
            status: 'Finalizado'
        }
    ];

    transferencias = [
        {
            id: '1',
            jogadorId: '1',
            timeOrigemId: '2',
            timeDestinoId: '1',
            data: '2025-01-15',
            valor: 50000000,
            tipo: 'Compra',
            status: 'Aprovada'
        }
    ];
}

// Funções utilitárias
function obterTime(id) {
    return times.find(time => time.id === id);
}

function obterJogador(id) {
    return jogadores.find(jogador => jogador.id === id);
}

function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function formatarData(data) {
    return new Date(data).toLocaleDateString('pt-BR');
}

function gerarId() {
    return Date.now().toString();
}

// Dashboard
function atualizarEstatisticasGerais() {
    document.getElementById('total-times').textContent = times.length;
    document.getElementById('total-jogos').textContent = jogos.filter(j => j.status === 'Finalizado').length;
    document.getElementById('rodada-atual').textContent = Math.max(...jogos.map(j => j.rodada), 1);
    
    const totalGols = jogadores.reduce((total, jogador) => total + jogador.gols, 0);
    document.getElementById('total-gols').textContent = totalGols;
}

function carregarDashboard() {
    carregarProximosJogos();
    carregarUltimosResultados();
    carregarArtilheiros();
}

function carregarProximosJogos() {
    const proximosJogos = jogos
        .filter(jogo => jogo.status === 'Agendado')
        .sort((a, b) => new Date(a.data) - new Date(b.data))
        .slice(0, 3);

    const container = document.getElementById('proximos-jogos');
    container.innerHTML = '';

    proximosJogos.forEach(jogo => {
        const timeCasa = obterTime(jogo.timeCasaId);
        const timeVisitante = obterTime(jogo.timeVisitanteId);
        
        const div = document.createElement('div');
        div.className = 'jogo-item';
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 0.5rem; margin-bottom: 0.5rem;">
                <div>
                    <strong>${timeCasa.nome} vs ${timeVisitante.nome}</strong>
                    <br>
                    <small>${formatarData(jogo.data)} - ${jogo.horario}</small>
                </div>
                ${jogo.youtube ? `<a href="${jogo.youtube}" target="_blank" class="btn" style="background: #ef4444; color: white; padding: 0.5rem; text-decoration: none; border-radius: 0.25rem;">YouTube</a>` : ''}
            </div>
        `;
        container.appendChild(div);
    });
}

function carregarUltimosResultados() {
    const ultimosResultados = jogos
        .filter(jogo => jogo.status === 'Finalizado')
        .sort((a, b) => new Date(b.data) - new Date(a.data))
        .slice(0, 3);

    const container = document.getElementById('ultimos-resultados');
    container.innerHTML = '';

    ultimosResultados.forEach(jogo => {
        const timeCasa = obterTime(jogo.timeCasaId);
        const timeVisitante = obterTime(jogo.timeVisitanteId);
        
        const div = document.createElement('div');
        div.innerHTML = `
            <div style="padding: 1rem; border: 1px solid #e5e7eb; border-radius: 0.5rem; margin-bottom: 0.5rem;">
                <strong>${timeCasa.nome} ${jogo.placarCasa || 0} x ${jogo.placarVisitante || 0} ${timeVisitante.nome}</strong>
                <br>
                <small>${formatarData(jogo.data)}</small>
            </div>
        `;
        container.appendChild(div);
    });
}

function carregarArtilheiros() {
    const artilheiros = [...jogadores]
        .sort((a, b) => b.gols - a.gols)
        .slice(0, 3);

    const container = document.getElementById('artilheiros');
    container.innerHTML = '';

    artilheiros.forEach((jogador, index) => {
        const time = obterTime(jogador.timeId);
        const div = document.createElement('div');
        div.innerHTML = `
            <div style="display: flex; align-items: center; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 0.5rem; margin-bottom: 0.5rem;">
                <div style="background: #3b82f6; color: white; width: 2rem; height: 2rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-right: 1rem; font-weight: bold;">
                    ${index + 1}
                </div>
                <div>
                    <strong>${jogador.nome}</strong>
                    <br>
                    <small>${time?.nome} - ${jogador.gols} gols</small>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// Times
function carregarTimes() {
    const container = document.getElementById('times-grid');
    container.innerHTML = '';

    times.forEach(time => {
        const saldoGols = time.golsFeitos - time.golsSofridos;
        const aproveitamento = ((time.pontos / (time.jogos * 3)) * 100).toFixed(1);
        
        const div = document.createElement('div');
        div.className = 'time-card';
        div.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${time.nome}</div>
                    <div class="card-subtitle">${time.cidade}</div>
                </div>
                <div class="card-actions">
                    <button class="action-btn edit" onclick="editarTime('${time.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="excluirTime('${time.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            
            <div style="margin-bottom: 1rem;">
                <p><strong>Estádio:</strong> ${time.estadio}</p>
                <p><strong>Fundação:</strong> ${time.fundacao}</p>
                <p><strong>Técnico:</strong> ${time.tecnico}</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
                <div>
                    <div style="font-weight: 600; color: #374151;">Pontos</div>
                    <div style="font-size: 1.5rem; font-weight: bold; color: #3b82f6;">${time.pontos}</div>
                </div>
                <div>
                    <div style="font-weight: 600; color: #374151;">Jogos</div>
                    <div style="font-size: 1.5rem; font-weight: bold;">${time.jogos}</div>
                </div>
                <div>
                    <div style="font-weight: 600; color: #374151;">Vitórias</div>
                    <div style="color: #10b981; font-weight: 600;">${time.vitorias}</div>
                </div>
                <div>
                    <div style="font-weight: 600; color: #374151;">Derrotas</div>
                    <div style="color: #ef4444; font-weight: 600;">${time.derrotas}</div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });

    atualizarSelectsTimes();
}

function atualizarSelectsTimes() {
    const selects = ['filtro-time', 'time-jogador', 'time-casa', 'time-visitante', 'time-origem', 'time-destino'];
    
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (select) {
            const currentValue = select.value;
            select.innerHTML = selectId === 'filtro-time' ? '<option value="">Todos os times</option>' : '<option value="">Selecione o time</option>';
            
            times.forEach(time => {
                const option = document.createElement('option');
                option.value = time.id;
                option.textContent = time.nome;
                select.appendChild(option);
            });
            
            select.value = currentValue;
        }
    });
}

function abrirModalTime() {
    editingId = null;
    document.getElementById('form-time').reset();
    document.querySelector('#modal-time h3').textContent = 'Novo Time';
    document.getElementById('modal-time').classList.add('active');
}

function editarTime(id) {
    const time = obterTime(id);
    if (time) {
        editingId = id;
        document.getElementById('nome-time').value = time.nome;
        document.getElementById('cidade-time').value = time.cidade;
        document.getElementById('estadio-time').value = time.estadio;
        document.getElementById('fundacao-time').value = time.fundacao;
        document.getElementById('tecnico-time').value = time.tecnico;
        document.querySelector('#modal-time h3').textContent = 'Editar Time';
        document.getElementById('modal-time').classList.add('active');
    }
}

function salvarTime(event) {
    event.preventDefault();
    
    const dados = {
        nome: document.getElementById('nome-time').value,
        cidade: document.getElementById('cidade-time').value,
        estadio: document.getElementById('estadio-time').value,
        fundacao: parseInt(document.getElementById('fundacao-time').value),
        tecnico: document.getElementById('tecnico-time').value
    };

    if (editingId) {
        const index = times.findIndex(t => t.id === editingId);
        times[index] = { ...times[index], ...dados };
    } else {
        const novoTime = {
            id: gerarId(),
            ...dados,
            pontos: 0,
            vitorias: 0,
            empates: 0,
            derrotas: 0,
            golsFeitos: 0,
            golsSofridos: 0,
            jogos: 0
        };
        times.push(novoTime);
    }

    fecharModal('modal-time');
    carregarTimes();
    atualizarEstatisticasGerais();
}

function excluirTime(id) {
    if (confirm('Tem certeza que deseja excluir este time?')) {
        times = times.filter(t => t.id !== id);
        carregarTimes();
        atualizarEstatisticasGerais();
    }
}

// Jogadores
function carregarJogadores() {
    const container = document.getElementById('jogadores-grid');
    container.innerHTML = '';

    const filtroTime = document.getElementById('filtro-time')?.value || '';
    const filtroPosicao = document.getElementById('filtro-posicao')?.value || '';

    const jogadoresFiltrados = jogadores.filter(jogador => {
        const matchTime = !filtroTime || jogador.timeId === filtroTime;
        const matchPosicao = !filtroPosicao || jogador.posicao === filtroPosicao;
        return matchTime && matchPosicao;
    });

    jogadoresFiltrados.forEach(jogador => {
        const time = obterTime(jogador.timeId);
        
        const div = document.createElement('div');
        div.className = 'jogador-card';
        div.innerHTML = `
            <div class="card-header">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="width: 3rem; height: 3rem; background: #dbeafe; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-user" style="color: #3b82f6;"></i>
                    </div>
                    <div>
                        <div class="card-title">${jogador.nome}</div>
                        <div class="card-subtitle">${jogador.posicao}</div>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="action-btn edit" onclick="editarJogador('${jogador.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="excluirJogador('${jogador.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            
            <div style="margin-bottom: 1rem;">
                <p><strong>Time:</strong> ${time?.nome || 'N/A'}</p>
                <p><strong>Idade:</strong> ${jogador.idade} anos</p>
                <p><strong>Jogos:</strong> ${jogador.jogos}</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #10b981;">${jogador.gols}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">Gols</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #3b82f6;">${jogador.assistencias}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">Assistências</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #fbbf24;">${jogador.cartaoAmarelo}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">Amarelos</div>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: bold; color: #ef4444;">${jogador.cartaoVermelho}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">Vermelhos</div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });

    atualizarSelectsJogadores();
}

function atualizarSelectsJogadores() {
    const select = document.getElementById('jogador-transferencia');
    if (select) {
        const currentValue = select.value;
        select.innerHTML = '<option value="">Selecione o jogador</option>';
        
        jogadores.forEach(jogador => {
            const time = obterTime(jogador.timeId);
            const option = document.createElement('option');
            option.value = jogador.id;
            option.textContent = `${jogador.nome} - ${time?.nome || 'N/A'}`;
            select.appendChild(option);
        });
        
        select.value = currentValue;
    }
}

function filtrarJogadores() {
    carregarJogadores();
}

function abrirModalJogador() {
    editingId = null;
    document.getElementById('form-jogador').reset();
    document.querySelector('#modal-jogador h3').textContent = 'Novo Jogador';
    document.getElementById('modal-jogador').classList.add('active');
}

function editarJogador(id) {
    const jogador = obterJogador(id);
    if (jogador) {
        editingId = id;
        document.getElementById('nome-jogador').value = jogador.nome;
        document.getElementById('posicao-jogador').value = jogador.posicao;
        document.getElementById('idade-jogador').value = jogador.idade;
        document.getElementById('time-jogador').value = jogador.timeId;
        document.querySelector('#modal-jogador h3').textContent = 'Editar Jogador';
        document.getElementById('modal-jogador').classList.add('active');
    }
}

function salvarJogador(event) {
    event.preventDefault();
    
    const dados = {
        nome: document.getElementById('nome-jogador').value,
        posicao: document.getElementById('posicao-jogador').value,
        idade: parseInt(document.getElementById('idade-jogador').value),
        timeId: document.getElementById('time-jogador').value
    };

    if (editingId) {
        const index = jogadores.findIndex(j => j.id === editingId);
        jogadores[index] = { ...jogadores[index], ...dados };
    } else {
        const novoJogador = {
            id: gerarId(),
            ...dados,
            gols: 0,
            assistencias: 0,
            cartaoAmarelo: 0,
            cartaoVermelho: 0,
            jogos: 0
        };
        jogadores.push(novoJogador);
    }

    fecharModal('modal-jogador');
    carregarJogadores();
}

function excluirJogador(id) {
    if (confirm('Tem certeza que deseja excluir este jogador?')) {
        jogadores = jogadores.filter(j => j.id !== id);
        carregarJogadores();
    }
}

// Jogos
function carregarJogos() {
    const container = document.getElementById('jogos-list');
    container.innerHTML = '';

    const filtroStatus = document.getElementById('filtro-status')?.value || '';

    const jogosFiltrados = jogos.filter(jogo => {
        return !filtroStatus || jogo.status === filtroStatus;
    });

    jogosFiltrados.forEach(jogo => {
        const timeCasa = obterTime(jogo.timeCasaId);
        const timeVisitante = obterTime(jogo.timeVisitanteId);
        
        const div = document.createElement('div');
        div.className = 'jogo-card';
        div.innerHTML = `
            <div class="jogo-header">
                <div class="jogo-times">
                    <div class="time-info">
                        <div class="time-nome">${timeCasa?.nome || 'N/A'}</div>
                        <div class="time-cidade">${timeCasa?.cidade || ''}</div>
                    </div>
                    
                    <div class="placar">
                        ${jogo.status === 'Finalizado' && jogo.placarCasa !== undefined ? 
                            `${jogo.placarCasa} - ${jogo.placarVisitante}` : 
                            '<span class="vs">VS</span>'
                        }
                    </div>
                    
                    <div class="time-info">
                        <div class="time-nome">${timeVisitante?.nome || 'N/A'}</div>
                        <div class="time-cidade">${timeVisitante?.cidade || ''}</div>
                    </div>
                </div>
                
                <div class="jogo-actions">
                    <span class="status-badge status-${jogo.status.toLowerCase().replace(' ', '')}">${jogo.status}</span>
                    ${jogo.youtube ? `<a href="${jogo.youtube}" target="_blank" class="btn btn-danger"><i class="fab fa-youtube"></i> Assistir</a>` : ''}
                </div>
            </div>
            
            <div class="jogo-info">
                <div><i class="fas fa-calendar"></i> ${formatarData(jogo.data)}</div>
                <div><i class="fas fa-clock"></i> ${jogo.horario}</div>
                <div><i class="fas fa-map-marker-alt"></i> ${jogo.local}</div>
                <div><i class="fas fa-trophy"></i> Rodada ${jogo.rodada}</div>
            </div>
        `;
        container.appendChild(div);
    });
}

function filtrarJogos() {
    carregarJogos();
}

function abrirModalJogo() {
    editingId = null;
    document.getElementById('form-jogo').reset();
    document.querySelector('#modal-jogo h3').textContent = 'Novo Jogo';
    document.getElementById('modal-jogo').classList.add('active');
}

function salvarJogo(event) {
    event.preventDefault();
    
    const dados = {
        timeCasaId: document.getElementById('time-casa').value,
        timeVisitanteId: document.getElementById('time-visitante').value,
        data: document.getElementById('data-jogo').value,
        horario: document.getElementById('horario-jogo').value,
        local: document.getElementById('local-jogo').value,
        rodada: parseInt(document.getElementById('rodada-jogo').value),
        youtube: document.getElementById('youtube-jogo').value || undefined
    };

    if (dados.timeCasaId === dados.timeVisitanteId) {
        alert('Os times devem ser diferentes');
        return;
    }

    const novoJogo = {
        id: gerarId(),
        ...dados,
        status: 'Agendado'
    };
    
    jogos.push(novoJogo);
    fecharModal('modal-jogo');
    carregarJogos();
    atualizarEstatisticasGerais();
}

// Classificação
function carregarClassificacao() {
    const container = document.getElementById('classificacao-body');
    container.innerHTML = '';

    const classificacao = [...times].sort((a, b) => {
        if (a.pontos !== b.pontos) return b.pontos - a.pontos;
        const saldoA = a.golsFeitos - a.golsSofridos;
        const saldoB = b.golsFeitos - b.golsSofridos;
        if (saldoA !== saldoB) return saldoB - saldoA;
        return b.golsFeitos - a.golsFeitos;
    });

    classificacao.forEach((time, index) => {
        const posicao = index + 1;
        const saldoGols = time.golsFeitos - time.golsSofridos;
        const aproveitamento = ((time.pontos / (time.jogos * 3)) * 100).toFixed(1);
        
        let posClass = '';
        if (posicao <= 4) posClass = 'pos-libertadores';
        else if (posicao <= 6) posClass = 'pos-sulamericana';
        else if (posicao >= classificacao.length - 3) posClass = 'pos-rebaixamento';
        
        const tr = document.createElement('tr');
        tr.className = posClass;
        tr.innerHTML = `
            <td><strong>${posicao}º</strong></td>
            <td>
                <div><strong>${time.nome}</strong></div>
                <div style="color: #64748b; font-size: 0.875rem;">${time.cidade}</div>
            </td>
            <td style="text-align: center; font-weight: bold; font-size: 1.125rem;">${time.pontos}</td>
            <td style="text-align: center;">${time.jogos}</td>
            <td style="text-align: center; color: #10b981; font-weight: 600;">${time.vitorias}</td>
            <td style="text-align: center; color: #fbbf24; font-weight: 600;">${time.empates}</td>
            <td style="text-align: center; color: #ef4444; font-weight: 600;">${time.derrotas}</td>
            <td style="text-align: center;">${time.golsFeitos}</td>
            <td style="text-align: center;">${time.golsSofridos}</td>
            <td style="text-align: center; color: ${saldoGols >= 0 ? '#10b981' : '#ef4444'}; font-weight: 600;">
                ${saldoGols > 0 ? '+' : ''}${saldoGols}
            </td>
            <td style="text-align: center;">${aproveitamento}%</td>
        `;
        container.appendChild(tr);
    });
}

// Transferências
function carregarTransferencias() {
    const container = document.getElementById('transferencias-list');
    container.innerHTML = '';

    const filtroStatus = document.getElementById('filtro-status-transferencia')?.value || '';

    const transferenciasFiltradas = transferencias.filter(t => {
        return !filtroStatus || t.status === filtroStatus;
    });

    transferenciasFiltradas.forEach(transferencia => {
        const jogador = obterJogador(transferencia.jogadorId);
        const timeOrigem = obterTime(transferencia.timeOrigemId);
        const timeDestino = obterTime(transferencia.timeDestinoId);
        
        const div = document.createElement('div');
        div.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 1rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            margin-bottom: 1rem;
        `;
        
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 2rem; margin-bottom: 1rem;">
                        <div style="text-align: center;">
                            <h4>${jogador?.nome || 'N/A'}</h4>
                            <small>${jogador?.posicao || ''}</small>
                        </div>
                        
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span>${timeOrigem?.nome || 'N/A'}</span>
                            <i class="fas fa-arrow-right" style="color: #3b82f6;"></i>
                            <span>${timeDestino?.nome || 'N/A'}</span>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 2rem; color: #64748b; font-size: 0.875rem;">
                        <div><i class="fas fa-calendar"></i> ${formatarData(transferencia.data)}</div>
                        ${transferencia.valor ? `<div><i class="fas fa-dollar-sign"></i> ${formatarMoeda(transferencia.valor)}</div>` : ''}
                    </div>
                </div>
                
                <div style="display: flex; flex-direction: column; gap: 0.5rem; align-items: end;">
                    <div style="display: flex; gap: 0.5rem;">
                        <span class="status-badge status-${transferencia.status.toLowerCase()}">${transferencia.status}</span>
                        <span class="status-badge tipo-${transferencia.tipo.toLowerCase()}">${transferencia.tipo}</span>
                    </div>
                    
                    ${transferencia.status === 'Pendente' ? `
                        <div style="display: flex; gap: 0.5rem;">
                            <button onclick="aprovarTransferencia('${transferencia.id}')" class="btn btn-success" style="padding: 0.5rem;">Aprovar</button>
                            <button onclick="rejeitarTransferencia('${transferencia.id}')" class="btn btn-danger" style="padding: 0.5rem;">Rejeitar</button>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function filtrarTransferencias() {
    carregarTransferencias();
}

function abrirModalTransferencia() {
    editingId = null;
    document.getElementById('form-transferencia').reset();
    document.querySelector('#modal-transferencia h3').textContent = 'Nova Transferência';
    document.getElementById('modal-transferencia').classList.add('active');
}

function salvarTransferencia(event) {
    event.preventDefault();
    
    const dados = {
        jogadorId: document.getElementById('jogador-transferencia').value,
        timeOrigemId: document.getElementById('time-origem').value,
        timeDestinoId: document.getElementById('time-destino').value,
        tipo: document.getElementById('tipo-transferencia').value,
        valor: document.getElementById('valor-transferencia').value ? 
               parseFloat(document.getElementById('valor-transferencia').value) : undefined
    };

    if (dados.timeOrigemId === dados.timeDestinoId) {
        alert('Time de origem e destino devem ser diferentes');
        return;
    }

    const novaTransferencia = {
        id: gerarId(),
        ...dados,
        data: new Date().toISOString().split('T')[0],
        status: 'Pendente'
    };
    
    transferencias.push(novaTransferencia);
    fecharModal('modal-transferencia');
    carregarTransferencias();
}

function aprovarTransferencia(id) {
    const index = transferencias.findIndex(t => t.id === id);
    if (index !== -1) {
        transferencias[index].status = 'Aprovada';
        carregarTransferencias();
    }
}

function rejeitarTransferencia(id) {
    const index = transferencias.findIndex(t => t.id === id);
    if (index !== -1) {
        transferencias[index].status = 'Rejeitada';
        carregarTransferencias();
    }
}

// Estatísticas
function carregarEstatisticas() {
    mostrarEstatistica('artilheiros');
}

function mostrarEstatistica(tipo) {
    // Atualizar navegação
    document.querySelectorAll('.stats-nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    const container = document.getElementById('estatisticas-content');
    
    if (tipo === 'artilheiros') {
        container.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem;">
                ${criarTabelaEstatistica('Artilheiros', jogadores.sort((a, b) => b.gols - a.gols), 'gols')}
                ${criarTabelaEstatistica('Assistências', jogadores.sort((a, b) => b.assistencias - a.assistencias), 'assistencias')}
            </div>
        `;
    } else if (tipo === 'disciplina') {
        container.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem;">
                ${criarTabelaEstatistica('Cartões Amarelos', jogadores.sort((a, b) => b.cartaoAmarelo - a.cartaoAmarelo), 'cartaoAmarelo')}
                ${criarTabelaEstatistica('Cartões Vermelhos', jogadores.filter(j => j.cartaoVermelho > 0).sort((a, b) => b.cartaoVermelho - a.cartaoVermelho), 'cartaoVermelho')}
            </div>
        `;
    }
}

function criarTabelaEstatistica(titulo, dados, campo) {
    const icones = {
        gols: 'fas fa-futbol',
        assistencias: 'fas fa-hands-helping',
        cartaoAmarelo: 'fas fa-square',
        cartaoVermelho: 'fas fa-square'
    };

    const cores = {
        gols: '#10b981',
        assistencias: '#3b82f6',
        cartaoAmarelo: '#fbbf24',
        cartaoVermelho: '#ef4444'
    };

    return `
        <div class="stats-table">
            <div class="stats-table-header">
                <h4>
                    <i class="${icones[campo]}" style="color: ${cores[campo]};"></i>
                    ${titulo}
                </h4>
            </div>
            ${dados.slice(0, 10).map((jogador, index) => {
                const time = obterTime(jogador.timeId);
                return `
                    <div class="stats-item">
                        <div class="player-info">
                            <div class="player-position" style="background: ${index < 3 ? cores[campo] : '#6b7280'};">
                                ${index + 1}
                            </div>
                            <div class="player-details">
                                <h5>${jogador.nome}</h5>
                                <p>${time?.nome || 'N/A'} • ${jogador.posicao}</p>
                            </div>
                        </div>
                        <div class="player-stats">
                            <div class="stat-value">${jogador[campo]}</div>
                            <div class="stat-label">${jogador.jogos} jogos</div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

// Modais
function fecharModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    editingId = null;
}

// Fechar modal ao clicar fora
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Menu mobile
document.getElementById('nav-toggle')?.addEventListener('click', function() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('mobile-active');
});

// Fechar menu mobile ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        const navMenu = document.getElementById('nav-menu');
        navMenu.classList.remove('mobile-active');
    });
});