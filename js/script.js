// Funcionalidades gerais do site - Mercados Locais
document.addEventListener('DOMContentLoaded', function() {
    // Menu mobile
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Inicializar chatbot
    initChatbot();
    
    // Verificar se o usuário está logado
    checkLoginStatus();
    
    // Inicializar funcionalidades específicas de cada página
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'ongs.html') {
        initMercadosFilter();
    } else if (currentPage === 'ong-detalhe.html') {
        loadMercadoDetails();
        initMetasProgress();
        initQRCodeModal();
    } else if (currentPage === 'login.html') {
        initLoginForm();
    } else if (currentPage === 'cadastro.html') {
        initCadastroForm();
    } else if (currentPage === 'painel.html') {
        initMemberDashboard();
    }
});

// Inicializar modal de QR Code
function initQRCodeModal() {
    const modal = document.getElementById('donation-modal');
    const donateBtns = document.querySelectorAll('.donate-btn');
    const closeBtn = document.querySelector('.modal-close');
    
    if (modal && donateBtns.length > 0 && closeBtn) {
        donateBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                modal.style.display = 'flex';
            });
        });
        
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
        
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
}

// Funções do Chatbot
function initChatbot() {
    const chatbotToggle = document.querySelector('.chatbot-toggle');
    const chatbotContainer = document.querySelector('.chatbot-container');
    const chatbotClose = document.querySelector('.chatbot-close');
    const chatbotInput = document.querySelector('.chatbot-input input');
    const chatbotSendBtn = document.querySelector('.chatbot-input button');
    const chatbotMessages = document.querySelector('.chatbot-messages');
    
    if (!chatbotToggle || !chatbotContainer || !chatbotClose || !chatbotInput || !chatbotSendBtn || !chatbotMessages) {
        return;
    }
    
    // Mostrar/esconder chatbot
    chatbotToggle.addEventListener('click', function() {
        chatbotContainer.style.display = 'flex';
        
        // Se for a primeira vez que abre, mostrar mensagem de boas-vindas
        if (chatbotMessages.children.length === 0) {
            addBotMessage('Olá! Sou o assistente virtual da Mercados Locais. Como posso ajudar você hoje?');
        }
    });
    
    chatbotClose.addEventListener('click', function() {
        chatbotContainer.style.display = 'none';
    });
    
    // Enviar mensagem
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message !== '') {
            addUserMessage(message);
            chatbotInput.value = '';
            
            // Simular digitação do bot
            setTimeout(function() {
                const botResponse = getBotResponse(message);
                addBotMessage(botResponse);
            }, 1000);
        }
    }
    
    chatbotSendBtn.addEventListener('click', sendMessage);
    
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Adicionar mensagem do usuário
    function addUserMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', 'message-user');
        messageElement.textContent = message;
        chatbotMessages.appendChild(messageElement);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Adicionar mensagem do bot
    function addBotMessage(message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', 'message-bot');
        messageElement.textContent = message;
        chatbotMessages.appendChild(messageElement);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Respostas pré-programadas do bot
    function getBotResponse(message) {
        message = message.toLowerCase();
        
        if (message.includes('olá') || message.includes('oi') || message.includes('bom dia') || message.includes('boa tarde') || message.includes('boa noite')) {
            return 'Olá! Como posso ajudar você hoje?';
        } else if (message.includes('quem é você') || message.includes('o que você faz')) {
            return 'Sou o assistente virtual da Mercados Locais. Estou aqui para responder suas dúvidas sobre nossa plataforma e como você pode apoiar os mercados locais.';
        } else if (message.includes('como apoiar') || message.includes('fazer contribuição') || message.includes('investir')) {
            return 'Para apoiar um mercado, você pode acessar a página "Como Ajudar" e escolher o mercado que deseja apoiar. Lá você encontrará todas as informações necessárias.';
        } else if (message.includes('cadastro') || message.includes('como me cadastrar') || message.includes('criar conta')) {
            return 'Para se cadastrar, clique em "Entrar" no menu superior e depois em "Criar conta". Preencha o formulário com seus dados e pronto!';
        } else if (message.includes('mercado') || message.includes('mercados')) {
            return 'Temos três mercados parceiros: Mercado da Vila, Empório do Sabor e Feira da Comunidade. Você pode conhecer mais sobre eles na página "Mercados" do nosso site.';
        } else if (message.includes('mercado da vila')) {
            return 'O Mercado da Vila é um ponto de encontro para produtores locais e consumidores que buscam produtos frescos e de qualidade. Você pode conhecer mais na página do mercado.';
        } else if (message.includes('empório do sabor') || message.includes('emporio do sabor')) {
            return 'No Empório do Sabor, valorizamos a culinária regional e os produtos artesanais. Queremos expandir nossa oferta de produtos gourmet e orgânicos. Saiba mais na página do mercado.';
        } else if (message.includes('feira da comunidade')) {
            return 'A Feira da Comunidade é um espaço vibrante onde a vizinhança se encontra para comprar, vender e celebrar a cultura local. Saiba mais na página do mercado.';
        } else if (message.includes('contato') || message.includes('falar com')) {
            return 'Você pode entrar em contato conosco pelo e-mail contato@mercadoslocais.org ou pelo telefone (11) 9999-9999. Também temos um formulário de contato na página "Contato".';
        } else if (message.includes('obrigado') || message.includes('obrigada') || message.includes('valeu')) {
            return 'Por nada! Estou sempre à disposição para ajudar. Tem mais alguma dúvida?';
        } else if (message.includes('tchau') || message.includes('até logo') || message.includes('adeus')) {
            return 'Até logo! Se precisar de mais ajuda, é só voltar aqui.';
        } else {
            return 'Desculpe, não entendi sua pergunta. Pode reformular ou perguntar sobre como apoiar mercados, se cadastrar, conhecer nossos mercados parceiros (Mercado da Vila, Empório do Sabor e Feira da Comunidade) ou entrar em contato conosco.';
        }
    }
}

// Funções de Login e Cadastro
function initLoginForm() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simulação de login (sem backend real)
            if (email && password) {
                // Salvar no localStorage para simular sessão
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                
                // Redirecionar para o painel
                window.location.href = 'painel.html';
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });
    }
}

function initCadastroForm() {
    const cadastroForm = document.getElementById('cadastro-form');
    
    if (cadastroForm) {
        cadastroForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            // Validação simples
            if (nome && email && password && confirmPassword) {
                if (password !== confirmPassword) {
                    alert('As senhas não coincidem.');
                    return;
                }
                
                // Salvar no localStorage para simular cadastro
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                localStorage.setItem('userName', nome);
                
                // Redirecionar para o painel
                window.location.href = 'painel.html';
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });
    }
}

function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';
    const loginLink = document.querySelector('a[href="login.html"]');
    
    if (isLoggedIn && loginLink) {
        const userEmail = localStorage.getItem('userEmail');
        loginLink.textContent = userEmail;
        loginLink.href = 'painel.html';
    }
}

function logout() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

// Funções para página de Mercados
function initMercadosFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const mercadoCards = document.querySelectorAll('.ong-card');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Remover classe active de todos os botões
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Adicionar classe active ao botão clicado
                this.classList.add('active');
                
                // Filtrar cards
                mercadoCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'todos' || category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
}

// Funções para página de detalhes do Mercado
function loadMercadoDetails() {
    // Obter ID do mercado da URL
    const urlParams = new URLSearchParams(window.location.search);
    const mercadoId = urlParams.get('id');
    
    // Dados dos mercados
    const mercadosData = {
        '1': {
            nome: 'Mercado da Vila',
            descricao: 'O Mercado da Vila é um ponto de encontro para produtores locais e consumidores que buscam produtos frescos e de qualidade. Nosso objetivo é fortalecer a economia local e promover hábitos alimentares saudáveis.',
            categoria: 'alimentos',
            imagem: 'images/mercado-da-vila.jpg',
            metas: [
                {
                    titulo: 'Reforma da Área de Hortifruti',
                    descricao: 'Arrecadar fundos para modernizar e ampliar a seção de hortifruti, garantindo melhor exposição e conservação dos produtos.',
                    valorAlvo: 30000,
                    valorAtual: 18000,
                    dataLimite: '31/12/2025'
                },
                {
                    titulo: 'Programa de Apoio ao Pequeno Produtor',
                    descricao: 'Criar um fundo para auxiliar pequenos produtores rurais com insumos e logística, incentivando a agricultura familiar.',
                    valorAlvo: 15000,
                    valorAtual: 7000,
                    dataLimite: '31/01/2026'
                }
            ]
        },
        '2': {
            nome: 'Empório do Sabor',
            descricao: 'No Empório do Sabor, valorizamos a culinária regional e os produtos artesanais. Queremos expandir nossa oferta de produtos gourmet e orgânicos, conectando artesãos e pequenos fabricantes aos nossos clientes.',
            categoria: 'artesanal',
            imagem: 'images/emporio-do-sabor.jpg',
            metas: [
                {
                    titulo: 'Expansão da Seção de Produtos Artesanais',
                    descricao: 'Financiar a expansão do espaço dedicado a produtos artesanais, como queijos, doces e embutidos, valorizando a produção local.',
                    valorAlvo: 25000,
                    valorAtual: 10000,
                    dataLimite: '30/06/2026'
                },
                {
                    titulo: 'Oficinas Culinárias Comunitárias',
                    descricao: 'Promover oficinas culinárias gratuitas para a comunidade, utilizando ingredientes locais e ensinando receitas tradicionais.',
                    valorAlvo: 10000,
                    valorAtual: 4000,
                    dataLimite: '31/03/2026'
                }
            ]
        },
        '3': {
            nome: 'Feira da Comunidade',
            descricao: 'A Feira da Comunidade é um espaço vibrante onde a vizinhança se encontra para comprar, vender e celebrar a cultura local. Nosso projeto visa melhorar a infraestrutura da feira, tornando-a mais acessível e agradável para todos.',
            categoria: 'eventos',
            imagem: 'images/feira-da-comunidade.jpg',
            metas: [
                {
                    titulo: 'Cobertura e Iluminação para a Feira',
                    descricao: 'Instalar coberturas e um novo sistema de iluminação para a feira, permitindo seu funcionamento em dias de chuva e à noite.',
                    valorAlvo: 40000,
                    valorAtual: 22000,
                    dataLimite: '31/12/2025'
                },
                {
                    titulo: 'Cadeiras e Mesas Comunitárias',
                    descricao: 'Adquirir mesas e cadeiras para criar uma área de convivência confortável para os visitantes da feira.',
                    valorAlvo: 8000,
                    valorAtual: 3000,
                    dataLimite: '28/02/2026'
                }
            ]
        }
    };
    
    // Carregar dados do mercado se existir
    if (mercadoId && mercadosData[mercadoId]) {
        const mercado = mercadosData[mercadoId];
        
        // Atualizar elementos da página com os dados do mercado
        const nomeElement = document.querySelector('.ong-title');
        const descricaoElement = document.querySelector('.ong-description');
        const imagemElement = document.querySelector('.ong-image');
        
        if (nomeElement) nomeElement.textContent = mercado.nome;
        if (descricaoElement) descricaoElement.textContent = mercado.descricao;
        if (imagemElement) imagemElement.src = mercado.imagem;
        
        // Carregar metas
        loadMetas(mercado.metas);
    }
}

function loadMetas(metas) {
    const metasContainer = document.querySelector('.metas-container');
    
    if (metasContainer && metas) {
        metasContainer.innerHTML = '';
        
        metas.forEach(meta => {
            const porcentagem = Math.round((meta.valorAtual / meta.valorAlvo) * 100);
            
            const metaElement = document.createElement('div');
            metaElement.className = 'meta-card';
            metaElement.innerHTML = `
                <h3>${meta.titulo}</h3>
                <p>${meta.descricao}</p>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${porcentagem}%"></div>
                </div>
                <div class="meta-stats">
                    <span>${porcentagem}% financiado</span>
                    <span>R$ ${meta.valorAtual.toLocaleString()} / R$ ${meta.valorAlvo.toLocaleString()}</span>
                </div>
                <p><strong>Data limite:</strong> ${meta.dataLimite}</p>
            `;
            
            metasContainer.appendChild(metaElement);
        });
    }
}

function initMetasProgress() {
    // Animar barras de progresso
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

function initMemberDashboard() {
    // Funcionalidades do painel do usuário
    const logoutBtn = document.getElementById('logout-btn');
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // Carregar dados do usuário
    const userName = localStorage.getItem('userName');
    const userEmail = localStorage.getItem('userEmail');
    
    const userNameElement = document.querySelector('.user-name');
    const userEmailElement = document.querySelector('.user-email');
    
    if (userNameElement && userName) userNameElement.textContent = userName;
    if (userEmailElement && userEmail) userEmailElement.textContent = userEmail;
}

