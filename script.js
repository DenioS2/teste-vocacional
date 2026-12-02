// --- DADOS DO USUÁRIOS ---
let dadosUsuario = {nome:"", nascimento:"", escolaridade:""};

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

const tipos=['R','I','A','S','E','C'];
const extras=[['Qual atividade você gostaria de experimentar em um curso?','Montar um circuito','Investigar uma hipótese','Criar uma ilustração','Ensinar uma habilidade','Planejar um negócio','Organizar documentos'],['Qual tarefa escolheria em uma feira escolar?','Instalar equipamentos','Analisar os dados da feira','Criar a identidade visual','Recepcionar visitantes','Negociar patrocínios','Controlar inscrições'],['Que resultado mais te satisfaz?','Um equipamento funcionando','Uma explicação comprovada','Uma obra original','Uma pessoa aprendendo','Uma meta de vendas alcançada','Um processo sem erros'],['Que desafio gostaria de enfrentar?','Reparar uma máquina','Investigar a qualidade da água','Produzir um vídeo','Ajudar alguém a estudar','Coordenar uma campanha','Organizar um inventário'],['Qual atividade você escolheria para conhecer uma profissão?','Acompanhar uma oficina','Visitar um centro de pesquisa','Conhecer um estúdio criativo','Acompanhar uma equipe de atendimento','Visitar uma empresa comercial','Conhecer um setor administrativo']];
extras.forEach(([pergunta,...opcoes])=>perguntas.push({pergunta,opcoes:opcoes.map((texto,i)=>({texto,perfil:tipos[i]}))}));
// Faixas editoriais provisórias: não representam pesquisa salarial.
const catalogo={R:[['Técnico em Mecânica',2200,3500,'Técnico em Mecânica'],['Técnico em Automação Industrial',2300,3800,'Técnico em Automação'],['Eletricista de manutenção',1900,3200,'Curso profissionalizante / técnico'],['Técnico em Agropecuária',1900,3200,'Técnico em Agropecuária'],['Técnico em Edificações',2200,3500,'Técnico em Edificações'],['Mecânico de manutenção',2000,3500,'Curso técnico ou profissionalizante']],I:[['Desenvolvedor de software júnior',2800,5000,'ADS, Computação ou formação prática'],['Analista de dados júnior',2800,4500,'Estatística, TI ou áreas afins'],['Técnico de laboratório',1800,3000,'Curso técnico pertinente'],['Analista de qualidade júnior',2300,3800,'Qualidade, Engenharia ou áreas afins'],['Analista de testes de software',2500,4200,'TI ou formação prática'],['Assistente de pesquisa',1800,3000,'Formação na área de pesquisa']],A:[['Designer gráfico',1800,3200,'Design ou formação prática'],['Designer UX/UI júnior',2500,4500,'Design, TI ou portfólio'],['Editor de vídeo',1800,3200,'Audiovisual ou formação prática'],['Ilustrador',1600,3000,'Artes ou portfólio'],['Assistente de criação',1700,2800,'Publicidade ou Design'],['Fotógrafo assistente',1500,2500,'Fotografia ou formação prática']],S:[['Técnico em Enfermagem',2200,3500,'Técnico em Enfermagem e registro'],['Assistente de RH',1800,2800,'RH ou Administração'],['Professor de educação básica',2500,4500,'Licenciatura'],['Assistente social',2500,4000,'Serviço Social e registro'],['Fisioterapeuta',2500,4000,'Fisioterapia e registro'],['Educador social',1700,2800,'Formação conforme vaga']],E:[['Assistente comercial',1800,3000,'Ensino médio ou Gestão Comercial'],['Vendedor interno',1600,2800,'Ensino médio; comissões variáveis'],['Analista de marketing júnior',2400,4000,'Marketing ou Publicidade'],['Assistente de projetos',2000,3300,'Administração ou áreas afins'],['Assistente de comércio exterior',2200,3500,'Comércio Exterior'],['Analista administrativo júnior',2300,3700,'Administração']],C:[['Assistente administrativo',1700,2600,'Ensino médio ou técnico'],['Assistente contábil',1900,3000,'Contabilidade ou técnico'],['Assistente de logística',1800,2900,'Logística ou técnico'],['Auxiliar financeiro',1700,2700,'Administração ou Finanças'],['Assistente de estoque',1600,2500,'Ensino médio ou Logística'],['Analista de compliance júnior',2600,4300,'Direito, Administração ou áreas afins']]};
const $=id=>document.getElementById(id);let atual=0,respostas=[],ordens=[],ranking=[];const dinheiro=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function tela(id){['tela-apresentacao','quiz','resultado'].forEach(x=>$(x).hidden=x!==id);window.scrollTo(0,0)}
$('nascimento').max=new Date().toLocaleDateString('sv-SE');
$('form-cadastro').onsubmit=e=>{e.preventDefault();Object.keys(dadosUsuario).forEach(k=>dadosUsuario[k]=$(k).value.trim());atual=0;respostas=[];ordens=perguntas.map(p=>shuffle(p.opcoes));tela('quiz');render()};
function render(){ $('progresso').style.width=`${respostas.filter(Boolean).length/perguntas.length*100}%`;$('contador-pergunta').textContent=`Pergunta ${atual+1} de ${perguntas.length}`;$('texto-pergunta').textContent=perguntas[atual].pergunta;$('caixa-opcoes').replaceChildren();ordens[atual].forEach(o=>{const b=document.createElement('button');b.className='btn-opcao';b.textContent=o.texto;b.setAttribute('aria-pressed',respostas[atual]===o.perfil);b.onclick=()=>{respostas[atual]=o.perfil;if(++atual===perguntas.length)resultado();else render()};$('caixa-opcoes').append(b)});$('voltar').disabled=atual===0;$('texto-pergunta').focus()}
$('voltar').onclick=()=>{if(atual>0){atual--;render()}};
// Seleção exploratória: distribuição proporcional dos interesses, sem alegar precisão por profissão.
function selecionarCarreiras(ranking){const grupos=ranking.filter(x=>x.p>0).map(x=>({...x, usados:0}));const saida=[];while(saida.length<5){const candidatos=grupos.filter(x=>x.usados<catalogo[x.t].length);if(!candidatos.length)break;const melhor=Math.max(...candidatos.map(x=>x.p/(x.usados+1)));const empatados=candidatos.filter(x=>x.p/(x.usados+1)===melhor);const g=empatados[Math.floor(Math.random()*empatados.length)];saida.push({t:g.t,item:catalogo[g.t][g.usados++]});}return saida;}
function calcularIdade(data){const [ano,mes,dia]=data.split('-').map(Number);const hoje=new Date();let idade=hoje.getFullYear()-ano;if(hoje.getMonth()+1<mes||(hoje.getMonth()+1===mes&&hoje.getDate()<dia))idade--;return idade;}
function resultado(){const pontos=Object.fromEntries(tipos.map(t=>[t,0]));respostas.forEach(t=>pontos[t]++);ranking=tipos.map(t=>({t,p:pontos[t]})).sort((a,b)=>b.p-a.p);const positivos=ranking.filter(x=>x.p>0);const corte=positivos[Math.min(2,positivos.length-1)].p;const destaque=positivos.filter(x=>x.p>=corte);const lideres=ranking.filter(x=>x.p===ranking[0].p);$('saudacao-usuario').textContent=`Olá, ${dadosUsuario.nome}! Estas são sugestões baseadas nas suas respostas.`;$('perfil-titulo').textContent='Perfis predominantes: '+destaque.map(x=>x.t).join(' / ');$('perfil-descricao').textContent=lideres.map(x=>perfis[x.t].descricao).join(' ')+' Empates são apresentados juntos, inclusive no limite dos três primeiros.';$('grafico').replaceChildren();ranking.forEach(({t,p})=>{const row=document.createElement('div');row.className='score';row.textContent=`${perfis[t].titulo} — ${p} de 20 (${p*5}% das escolhas)`;const bar=document.createElement('div');bar.className='bar';const fill=document.createElement('div');fill.style.width=p*5+'%';bar.append(fill);$('grafico').append(row,bar)});$('lista-carreiras-dropdowns').replaceChildren();selecionarCarreiras(ranking).forEach(({t, item})=>{const [nome,min,max,curso]=item;const d=document.createElement('details');d.className='career';const sum=document.createElement('summary');sum.textContent=nome;const sal=document.createElement('span');sal.className='salary';sal.textContent=`${dinheiro(min)} – ${dinheiro(max)} / mês (estimativa provisória)`;sum.append(sal);const p=document.createElement('p');p.textContent=`Formação: ${curso}. Área sugerida por sua afinidade com o perfil ${perfis[t].titulo}.`;d.append(sum,p);$('lista-carreiras-dropdowns').append(d)});tela('resultado')}
$('feedback-form').onsubmit=async e=>{e.preventDefault();$('enviar').disabled=true;try{const r=await fetch('https://formspree.io/f/mzdnnlpo',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({nome:dadosUsuario.nome,idade:`${calcularIdade(dadosUsuario.nascimento)} anos`,escolaridade:dadosUsuario.escolaridade,email:$('input-email-news').value,feedback:$('texto-feedback').value,perfilPredominante:ranking.filter(x=>x.p===ranking[0].p).map(x=>perfis[x.t].titulo).join(' / ')})});if(!r.ok)throw Error();$('feedback-status').textContent='Obrigado! Feedback enviado.';e.target.reset()}catch{$('feedback-status').textContent='Não foi possível enviar. Tente novamente.'}finally{$('enviar').disabled=false}};
$('copiar').onclick=async()=>{try{await navigator.clipboard.writeText($('pix').value.trim());$('pix-status').textContent='Código copiado!'}catch{$('pix').focus();$('pix').select();$('pix-status').textContent='Selecione e copie o código manualmente.'}};
$('pdf').onclick=()=>{const ds=[...$('lista-carreiras-dropdowns').querySelectorAll('details')];const estado=ds.map(d=>d.open);ds.forEach(d=>d.open=true);window.print();ds.forEach((d,i)=>d.open=estado[i])};
$('reiniciar').onclick=()=>{$('form-cadastro').reset();$('feedback-form').reset();$('feedback-status').textContent='';$('pix-status').textContent='';Object.keys(dadosUsuario).forEach(k=>dadosUsuario[k]='');respostas=[];ranking=[];tela('tela-apresentacao')};
