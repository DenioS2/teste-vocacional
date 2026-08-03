// --- DADOS DO USUÁRIOS ---
let dadosUsuario = {
    nome: "",
    nascimento: "",
    escolaridade: "",
    cursos: "",
    profissao: "",
    experiencia: ""
};

// --- DADOS DO TESTE GRATUITO (15 Perguntas curtas e diretas baseadas em Holland, hobbies, campo, tecnologia, etc.) ---
const perguntas = [
    {
        pergunta: "O que você mais prefere fazer no seu tempo livre (hobby)?",
        opcoes: [
            { texto: "Mexer com ferramentas, consertar coisas ou montar equipamentos.", perfil: "R" },
            { texto: "Pesquisar curiosidades na internet, ler sobre ciência ou resolver enigmas.", perfil: "I" },
            { texto: "Desenhar, pintar, tocar instrumentos ou criar conteúdos visuais.", perfil: "A" },
            { texto: "Conversar com amigos, ajudar pessoas ou organizar eventos sociais.", perfil: "S" },
            { texto: "Liderar jogos, negociar trocas ou planejar projetos e vendas.", perfil: "E" },
            { texto: "Organizar coleções, planejar tarefas ou manter tudo em ordem rigorosa.", perfil: "C" }
        ]
    },
    {
        pergunta: "Como você se sai ao realizar atividades manuais ou físicas?",
        opcoes: [
            { texto: "Tenho muita facilidade para manusear ferramentas, máquinas e trabalhos práticos.", perfil: "R" },
            { texto: "Prefiro analisar como as coisas funcionam por dentro antes de mexer.", perfil: "I" },
            { texto: "Gosto de dar um toque estético, artístico ou criativo ao que faço.", perfil: "A" },
            { texto: "Prefiro trabalhos onde o foco principal seja interagir e ajudar pessoas.", perfil: "S" },
            { texto: "Gosto de coordenar grupos e colocar projetos práticos em ação.", perfil: "E" },
            { texto: "Gosto de seguir instruções passo a passo com muita precisão e limpeza.", perfil: "C" }
        ]
    },
    {
        pergunta: "Qual sua relação com o campo, agricultura, pecuária ou manejo da terra?",
        opcoes: [
            { texto: "Adoro atividades ao ar livre, lidar com plantas, animais, máquinas agrícolas ou fazendas.", perfil: "R" },
            { texto: "Tenho interesse científico em biotecnologia, agronomia ou ecossistemas naturais.", perfil: "I" },
            { texto: "Acho belas as paisagens rurais e gosto de registrar a natureza em fotos ou artes.", perfil: "A" },
            { texto: "Gosto de apoiar comunidades rurais, cooperativas ou educação no campo.", perfil: "S" },
            { texto: "Vejo grande potencial de negócios, inovação e lucro no agronegócio moderno.", perfil: "E" },
            { texto: "Gosto de planejar a logística, controle de estoque e planilhas de produção rural.", perfil: "C" }
        ]
    },
    {
        pergunta: "Diante de um problema lógico ou científico complexo, qual sua reação?",
        opcoes: [
            { texto: "Prefiro uma abordagem direta e prática para consertar o que quebrou.", perfil: "R" },
            { texto: "Amo investigar a fundo a causa raiz, testar hipóteses e analisar dados.", perfil: "I" },
            { texto: "Tento imaginar soluções inovadoras e fora do padrão convencional.", perfil: "A" },
            { texto: "Procuro saber como esse problema afeta as pessoas ao meu redor.", perfil: "S" },
            { texto: "Busco transformar esse problema em uma oportunidade comercial vantajosa.", perfil: "E" },
            { texto: "Verifico os registros, prazos e regras para garantir que nada passe despercebido.", perfil: "C" }
        ]
    },
    {
        pergunta: "Em um trabalho em grupo na escola ou curso, qual papel você assume naturalmente?",
        opcoes: [
            { texto: "Aquele que monta a parte prática, constrói os protótipos ou mexe na tecnologia.", perfil: "R" },
            { texto: "O que busca as informações teóricas mais profundas e valida os dados.", perfil: "I" },
            { texto: "O responsável pela apresentação visual, design, criatividade e estética.", perfil: "A" },
            { texto: "O que une a equipe, escuta os colegas e resolve desentendimentos.", perfil: "S" },
            { texto: "O líder que divide as tarefas, cobra os prazos e apresenta o projeto para todos.", perfil: "E" },
            { texto: "O que organiza o documento final, formata as normas e revisa cada detalhe.", perfil: "C" }
        ]
    },
    {
        pergunta: "Qual tipo de leitura ou conteúdo mais prende sua atenção na internet?",
        opcoes: [
            { texto: "Vídeos de mecânica, construções, robótica ou manejo de equipamentos.", perfil: "R" },
            { texto: "Artigos científicos, documentários de história, física ou tecnologia.", perfil: "I" },
            { texto: "Filmes, design, música, moda ou artes visuais.", perfil: "A" },
            { texto: "Histórias humanas, psicologia, dicas de relacionamento e desenvolvimento pessoal.", perfil: "S" },
            { texto: "Estratégias de empreendedorismo, investimentos, marketing e cases de sucesso.", perfil: "E" },
            { texto: "Organização financeira, planilhas, leis, produtividade e rotinas otimizadas.", perfil: "C" }
        ]
    },
    {
        pergunta: "Como você prefere lidar com o aprendizado de algo novo?",
        opcoes: [
            { texto: "Praticando imediatamente com as mãos, desmontando e montando.", perfil: "R" },
            { texto: "Entendendo a teoria lógica por trás do funcionamento.", perfil: "I" },
            { texto: "Experimentando livremente de forma criativa e intuitiva.", perfil: "A" },
            { texto: "Estudando em grupos, trocando ideias e debatendo com colegas.", perfil: "S" },
            { texto: "Focando em como aplicar esse conhecimento para gerar resultados rápidos.", perfil: "E" },
            { texto: "Seguindo um cronograma estruturado, apostilas e anotações organizadas.", perfil: "C" }
        ]
    },
    {
        pergunta: "Qual ambiente de trabalho ou estudo te deixa mais motivado(a)?",
        opcoes: [
            { texto: "Ambientes dinâmicos, oficinas, laboratórios práticos ou áreas abertas/campo.", perfil: "R" },
            { texto: "Espaços silenciosos, focados em pesquisa, análise e tecnologia.", perfil: "I" },
            { texto: "Estúdios de criação livres, coloridos e inspiradores.", perfil: "A" },
            { texto: "Locais com intensa circulação de pessoas, clínicas, escolas ou atendimento.", perfil: "S" },
            { texto: "Salas de reuniões corporativas, escritórios modernos ou centros comerciais.", perfil: "E" },
            { texto: "Ambientes corporativos organizados, bancos ou departamentos administrativos.", perfil: "C" }
        ]
    },
    {
        pergunta: "Qual destas habilidades você sente que tem mais facilidade para desenvolver?",
        opcoes: [
            { texto: "Habilidade manual, coordenação motora e destreza com instrumentos.", perfil: "R" },
            { texto: "Facilidade com matemática, lógica, estatística e computação.", perfil: "I" },
            { texto: "Criatividade artística, expressão escrita ou visual marcante.", perfil: "A" },
            { texto: "Empatia, escuta ativa e facilidade para aconselhar pessoas.", perfil: "S" },
            { texto: "Poder de persuasão, negociação e autoconfiança para liderar.", perfil: "E" },
            { texto: "Atenção meticulosa a detalhes, conferência de dados e pontualidade.", perfil: "C" }
        ]
    },
    {
        pergunta: "O que mais te incomodaria em uma profissão futura?",
        opcoes: [
            { texto: "Ter que trabalhar o dia todo sentado sem poder construir ou manusear nada prático.", perfil: "R" },
            { texto: "Ter que executar tarefas repetitivas sem poder investigar ou pensar criticamente.", perfil: "I" },
            { texto: "Ter que seguir regras excessivamente rígidas e burocráticas sem liberdade criativa.", perfil: "A" },
            { texto: "Trabalhar isolado(a) o dia todo sem contato ou ajuda a outras pessoas.", perfil: "S" },
            { texto: "Não ter autonomia para tomar decisões, crescer financeiramente ou liderar.", perfil: "E" },
            { texto: "Trabalhar em ambientes caóticos, desorganizados e sem nenhuma rotina clara.", perfil: "C" }
        ]
    },
    {
        pergunta: "Em momentos de lazer ou férias, qual opção mais combina com você?",
        opcoes: [
            { texto: "Fazer trilhas, acampar, cuidar do jardim ou consertar algo em casa.", perfil: "R" },
            { texto: "Visitar museus de ciência, ler livros complexos ou montar quebra-cabeças difíceis.", perfil: "I" },
            { texto: "Ir a exposições de arte, festivais de cinema ou criar projetos autorais.", perfil: "A" },
            { texto: "Reunir a família e amigos para churrascos, festas ou ações voluntárias.", perfil: "S" },
            { texto: "Participar de palestras de empreendedorismo, feiras de negócios ou planejar novas metas.", perfil: "E" },
            { texto: "Organizar finanças pessoais, planejar roteiros de viagem detalhados com horários.", perfil: "C" }
        ]
    },
    {
        pergunta: "Como você avalia sua capacidade de lidar com ferramentas tecnológicas ou máquinas?",
        opcoes: [
            { texto: "Excelente; pego logo o jeito de operar qualquer equipamento mecânico ou digital.", perfil: "R" },
            { texto: "Gosto de entender a programação interna e a lógica de funcionamento dos sistemas.", perfil: "I" },
            { texto: "Uso a tecnologia como ferramenta para criar artes, vídeos e designs incríveis.", perfil: "A" },
            { texto: "Uso a tecnologia principalmente para conectar pessoas e facilitar a comunicação.", perfil: "S" },
            { texto: "Vejo a tecnologia como grande aliada para alavancar negócios e vendas.", perfil: "E" },
            { texto: "Uso softwares de planilhas e banco de dados com extrema organização e exatidão.", perfil: "C" }
        ]
    },
    {
        pergunta: "Se você pudesse escolher um projeto de impacto para realizar, qual seria?",
        opcoes: [
            { texto: "Construir uma máquina útil, uma estufa agrícola automatizada ou uma estrutura física.", perfil: "R" },
            { texto: "Descobrir uma cura, criar um algoritmo inteligente ou resolver um mistério científico.", perfil: "I" },
            { texto: "Lançar uma marca de design, escrever um livro ou produzir uma obra artística.", perfil: "A" },
            { texto: "Criar um projeto social para educar crianças ou apoiar comunidades carentes.", perfil: "S" },
            { texto: "Fundar uma empresa de sucesso que gere empregos e movimente o mercado.", perfil: "E" },
            { texto: "Implantar um sistema de gestão impecável que elimine qualquer erro operacional.", perfil: "C" }
        ]
    },
    {
        pergunta: "Qual palavra melhor define seu estilo pessoal de tomada de decisão?",
        opcoes: [
            { texto: "Praticidade", perfil: "R" },
            { texto: "Racionalidade", perfil: "I" },
            { texto: "Originalidade", perfil: "A" },
            { texto: "Empatia", perfil: "S" },
            { texto: "Oportunidade", perfil: "E" },
            { texto: "Metodicidade", perfil: "C" }
        ]
    },
    {
        pergunta: "Qual frase abaixo você diria que mais se parece com sua personalidade?",
        opcoes: [
            "Prefiro mostrar o que sei fazendo do que apenas falando.",
            "Sou curioso(a) e gosto de entender o porquê de todas as coisas.",
            "Gosto de me expressar de maneira única e criativa.",
            "Sinto satisfação genuína em ver o bem estar das pessoas ao meu redor.",
            "Gosto de desafios, metas ousadas e de influenciar cenários.",
            "Valorizo a ordem, a disciplina e a clareza em tudo o que faço."
        ].map((texto, i) => ({ texto, perfil: ["R", "I", "A", "S", "E", "C"][i] }))
    }
];

// --- DEFINIÇÕES DOS PERFIS COM JUSTIFICATIVAS DETALHADAS PARA OS DROPDOWNS ---
const perfis = {
    "R": {
        titulo: "Realista (Prático / Técnico / Campo)",
        descricao: "Pessoas com forte orientação Realista preferem atividades práticas que envolvem o manuseio físico de objetos, ferramentas, máquinas, tecnologia aplicada ou manejo da terra e agricultura. Valorizam a estabilidade, resultados visíveis e concretos.",
        carreiras: [
            { nome: "Agronomia e Zootecnia", justificativa: "Combina perfeitamente com seu interesse em manejo do campo, pecuária, agricultura e produção sustentável de alimentos." },
            { nome: "Engenharias (Civil, Mecânica, Elétrica)", justificativa: "Exige raciocínio prático e habilidade para projetar, construir e operar estruturas físicas e maquinários." },
            { nome: "Ciência da Computação / Redes", justificativa: "Atende ao seu gosto por configurar hardwares, sistemas operacionais e infraestrutura tecnológica de forma prática." },
            { nome: "Arquitetura e Urbanismo", justificativa: "Permite materializar projetos físicos, unindo a visão técnica com a construção de espaços reais." }
        ]
    },
    "I": {
        titulo: "Investigativo (Analítico / Científico)",
        descricao: "O perfil Investigativo é voltado para a compreensão teórica, científica e racional do mundo. São pessoas altamente analíticas, intelectuais e observadoras, que preferem trabalhar avaliando dados e decifrando enigmas lógicos.",
        carreiras: [
            { nome: "Medicina e Biomedicina", justificativa: "Requer profunda investigação científica, análise de sintomas e dedicação à pesquisa biológica e humana." },
            { nome: "Ciência de Dados e Inteligência Artificial", justificativa: "Foca na análise estatística avançada, reconhecimento de padrões lógicos em grandes volumes de dados." },
            { nome: "Física, Química ou Astronomia", justificativa: "Ideal para mentes curiosas que buscam desvendar as leis fundamentais do universo através da pesquisa." },
            { nome: "Engenharia de Software (Back-End)", justificativa: "Envolve resolver problemas lógicos complexos e estruturar a arquitetura lógica de sistemas digitais." }
        ]
    },
    "A": {
        titulo: "Artístico (Criativo / Expressivo)",
        descricao: "Perfis Artísticos possuem alta necessidade de autoexpressão, originalidade e independência. Eles florescem em ambientes dinâmicos, livres de regras rígidas, utilizando a imaginação para inovar.",
        carreiras: [
            { nome: "Design UX/UI e Gráfico", justificativa: "Valoriza sua capacidade de criar identidades visuais e experiências estéticas marcantes para o usuário." },
            { nome: "Publicidade, Criação e Marketing de Conteúdo", justificativa: "Permite criar campanhas originais, redigir textos persuasivos e dar asas à inovação conceitual." },
            { nome: "Cinema, Animação e Produção Audiovisual", justificativa: "Área perfeita para expressar narrativas visuais, edição de vídeos e direção artística." },
            { nome: "Arquitetura e Design de Interiores", justificativa: "Une a expressão artística estética com a criação de ambientes únicos e inspiradores." }
        ]
    },
    "S": {
        titulo: "Social (Humano / Comunicativo)",
        descricao: "O tipo Social direciona suas energias para pessoas. Sentem profunda necessidade de ajudar, ensinar, curar ou desenvolver o potencial humano. Possuem excelente comunicação verbal e empatia.",
        carreiras: [
            { nome: "Psicologia e Saúde Mental", justificativa: "Alinhada à sua forte empatia e habilidade de escuta para auxiliar no desenvolvimento e bem-estar humano." },
            { nome: "Pedagogia e Gestão Educacional", justificativa: "Permite atuar diretamente na formação de pessoas, ensino de novos conceitos e transformação social." },
            { nome: "Enfermagem e Fisioterapia", justificativa: "Focadas no cuidado direto, reabilitação e suporte humanizado a pacientes em clínicas e hospitais." },
            { nome: "Recursos Humanos e Gestão de Pessoas", justificativa: "Ideal para mediar conflitos, treinar colaboradores e criar um ambiente de trabalho acolhedor." }
        ]
    },
    "E": {
        titulo: "Empreendedor (Líder / Persuasivo)",
        descricao: "Indivíduos Empreendedores são focados em liderança, persuasão e alcance de objetivos organizacionais ou financeiros. Gostam de influenciar pessoas, coordenar projetos de alto impacto e assumir riscos.",
        carreiras: [
            { nome: "Administração de Empresas e Negócios", justificativa: "Fornece a base para gerenciar equipes, traçar estratégias de mercado e liderar corporações." },
            { nome: "Direito e Advocacia Corporativa", justificativa: "Exige poder de argumentação persuasiva, defesa de teses e negociação estratégica de acordos." },
            { nome: "Marketing e Growth Hacking", justificativa: "Voltado para alavancar vendas, persuadir públicos e expandir marcas no mercado competitivo." },
            { nome: "Relações Internacionais e Comércio Exterior", justificativa: "Permite negociar acordos globais, liderar parcerias e transitar com desenvoltura em cenários corporativos." }
        ]
    },
    "C": {
        titulo: "Convencional (Organizado / Metódico)",
        descricao: "O perfil Convencional demonstra alta preferência por atividades estruturadas, regras claras, processamento sistemático de dados e organização minuciosa. São profissionais altamente precisos e confiáveis.",
        carreiras: [
            { nome: "Contabilidade, Auditoria e Finanças", justificativa: "Exige rigor técnico absoluto na verificação de balanços, relatórios financeiros e conformidade legal." },
            { nome: "Logística e Cadeia de Suprimentos", justificativa: "Focada no controle metódico de fluxos de mercadorias, prazos de entrega e eficiência operacional." },
            { nome: "Segurança da Informação e Compliance", justificativa: "Ideal para monitorar regras de acesso, proteger dados e garantir o cumprimento de normas rígidas." },
            { nome: "Administração Pública", justificativa: "Valoriza a adesão estrita a processos burocráticos legais e organização documental sistemática." }
        ]
    }
};

// --- VARIÁVEIS DE CONTROLE DO SISTEMA ---
let perguntaAtual = 0;
let pontuacao = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

// --- FUNÇÕES DA APLICAÇÃO ---

function iniciarTeste(event) {
    event.preventDefault();
    
    // Capturar dados do formulário
    dadosUsuario.nome = document.getElementById("nome").value;
    dadosUsuario.nascimento = document.getElementById("nascimento").value;
    dadosUsuario.escolaridade = document.getElementById("escolaridade").value;
    dadosUsuario.cursos = document.getElementById("cursos").value;
    dadosUsuario.profissao = document.getElementById("profissao").value;
    dadosUsuario.experiencia = document.getElementById("experiencia").value;

    // Transicionar telas
    document.getElementById("tela-apresentacao").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    
    carregarPergunta();
}

function carregarPergunta() {
    if (perguntaAtual < perguntas.length) {
        const porcentagem = ((perguntaAtual + 1) / perguntas.length) * 100;
        document.getElementById("progresso").style.width = porcentagem + "%";
        document.getElementById("contador-pergunta").innerText = `Pergunta ${perguntaAtual + 1} de ${perguntas.length}`;

        const dadosPergunta = perguntas[perguntaAtual];
        document.getElementById("texto-pergunta").innerText = dadosPergunta.pergunta;
        
        const caixaOpcoes = document.getElementById("caixa-opcoes");
        caixaOpcoes.innerHTML = "";

        // Embaralhar opções para evitar viés
        const opcoesEmbaralhadas = [...dadosPergunta.opcoes].sort(() => Math.random() - 0.5);

        opcoesEmbaralhadas.forEach(opcao => {
            const botao = document.createElement("button");
            botao.classList.add("btn-opcao");
            botao.innerText = opcao.texto;
            botao.onclick = () => processarResposta(opcao.perfil);
            caixaOpcoes.appendChild(botao);
        });
    } else {
        mostrarResultado();
    }
}

function processarResposta(perfilSelecionado) {
    pontuacao[perfilSelecionado]++;
    perguntaAtual++;
    carregarPergunta();
}

// FUNÇÃO AUXILIAR PARA CALCULAR O PERFIL VENCEDOR
function calcularPerfilPredominante() {
    let maiorPerfil = "R";
    let maiorPontos = -1;
    
    for (const perfil in pontuacao) {
        if (pontuacao[perfil] > maiorPontos) {
            maiorPontos = pontuacao[perfil];
            maiorPerfil = perfil;
        }
    }
    return perfis[maiorPerfil] ? perfis[maiorPerfil].titulo : maiorPerfil;
}

function mostrarResultado() {
    document.getElementById("progresso").style.width = "100%";
    document.getElementById("quiz").style.display = "none";
    document.getElementById("resultado").style.display = "block";

    // Saudação personalizada com o nome
    document.getElementById("saudacao-usuario").innerText = `Olá, ${dadosUsuario.nome}! Com base nas suas respostas e histórico, identificamos seu perfil predominante:`;

    // Encontrar perfil com maior pontuação
    let maiorPerfil = "R";
    let maiorPontos = -1;
    
    for (const perfil in pontuacao) {
        if (pontuacao[perfil] > maiorPontos) {
            maiorPontos = pontuacao[perfil];
            maiorPerfil = perfil;
        }
    }

    const dadosPerfil = perfis[maiorPerfil];
    document.getElementById("perfil-titulo").innerText = dadosPerfil.titulo;
    document.getElementById("perfil-descricao").innerText = dadosPerfil.descricao;

    // Montar lista de carreiras com menus Dropdown (Accordion) interativos
    const listaCarreirasContainer = document.getElementById("lista-carreiras-dropdowns");
    listaCarreirasContainer.innerHTML = "";
    
    dadosPerfil.carreiras.forEach((carreiraObj) => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("carreira-item");
        
        const headerDiv = document.createElement("div");
        headerDiv.classList.add("carreira-header");
        headerDiv.innerText = carreiraObj.nome;
        
        const conteudoDiv = document.createElement("div");
        conteudoDiv.classList.add("carreira-conteudo");
        conteudoDiv.innerText = carreiraObj.justificativa;
        
        // Evento de clique para abrir/fechar o dropdown
        headerDiv.onclick = () => {
            const todosItens = listaCarreirasContainer.querySelectorAll('.carreira-item');
            todosItens.forEach(el => {
                if (el !== itemDiv) el.classList.remove('ativo');
            });
            itemDiv.classList.toggle("ativo");
        };

        itemDiv.appendChild(headerDiv);
        itemDiv.appendChild(conteudoDiv);
        listaCarreirasContainer.appendChild(itemDiv);
    });
}

// FUNÇÃO DE FEEDBACK INTEGRADA COM O SEU FORMSPREE (ENVIANDO CADASTRO + TESTE + FEEDBACK)
async function enviarFeedbackEmail() {
    const feedback = document.getElementById("texto-feedback").value;
    const emailUsuario = document.getElementById("input-email-news").value;

    if (!emailUsuario || !emailUsuario.includes("@")) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    const perfilResultado = calcularPerfilPredominante();

    try {
        const resposta = await fetch("https://formspree.io/f/mzdnnlpo", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: emailUsuario,
                feedback: feedback,
                // Dados completos de cadastro do usuário
                nome: dadosUsuario.nome,
                nascimento: dadosUsuario.nascimento,
                escolaridade: dadosUsuario.escolaridade,
                cursos: dadosUsuario.cursos,
                profissao: dadosUsuario.profissao,
                experiencia: dadosUsuario.experiencia,
                // Resultado do teste
                perfilPredominante: perfilResultado
            })
        });

        if (resposta.ok) {
            alert(`Obrigado pelo feedback, ${dadosUsuario.nome}! Sua mensagem foi enviada com sucesso.`);
            document.getElementById("texto-feedback").value = "";
            document.getElementById("input-email-news").value = "";
        } else {
            alert("Ocorreu um erro ao enviar. Tente novamente em instantes.");
        }
    } catch (erro) {
        alert("Erro de conexão ao enviar o feedback.");
    }
}

function desbloquearRelatorioCompleto() {
    // Link oficial do Mercado Pago integrado
    const linkMercadoPago = "https://mpago.la/1GrqnKR";
    window.open(linkMercadoPago, "_blank");
}

function reiniciarTeste() {
    perguntaAtual = 0;
    pontuacao = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    dadosUsuario = { nome: "", nascimento: "", escolaridade: "", cursos: "", profissao: "", experiencia: "" };
    
    document.getElementById("form-cadastro").reset();
    document.getElementById("resultado").style.display = "none";
    document.getElementById("tela-apresentacao").style.display = "block";
}
