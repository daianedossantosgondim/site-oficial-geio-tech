import Link from "next/link";
import { Acao, DuasColunas, Envelope, Grade, Heroi, ListaTecnica, Nota, Pilha, Secao, SecaoCabecalho } from "@geio/ui";
import { marca, produto } from "@geio/tokens";
import { metadadosDaRota } from "@/conteudo/metadados";

export const metadata = metadadosDaRota({
  titulo: "PDCAction",
  descricao:
    "PDCAction: plataforma de inteligência operacional preditiva, prescritiva e executiva, com governança e compliance. Transforma dados operacionais em decisões estruturadas e ações supervisionadas. Em desenvolvimento.",
  caminho: "/pdcaction",
});

const ASSUNTO = encodeURIComponent("Lista de interesse - PDCAction");

export default function PDCAction() {
  return (
    <>
      <Heroi>
        <Envelope>
          <Pilha>
            <p className="rotulo">Software · em desenvolvimento</p>
            <h1>PDCAction</h1>
            <p className="subtitulo">
              Plataforma de inteligência operacional preditiva, prescritiva e executiva. Transforma
              dados operacionais em decisões estruturadas e ações supervisionadas — com mais
              eficiência, previsibilidade e melhoria contínua.
            </p>
          </Pilha>
        </Envelope>
      </Heroi>

      <Secao rotuladaPor="titulo-origem">
        <Envelope className="pilha-larga">
          <SecaoCabecalho
            rotulo="Origem"
            titulo="Por que o framework GEIO e o PDCAction existem"
            tituloId="titulo-origem"
            subtitulo="Daiane Gondim, técnica em Planejamento e Controle da Produção, mapeou as dores que travam o PCP hoje e a exigência que vem a seguir. O framework GEIO e o PDCAction foram criados a partir dessas demandas."
          />
          <p className="rotulo">As dores do PCP hoje</p>
          <ListaTecnica
            itens={[
              { codigo: "01", descricao: <><strong>Cadeia de suprimento instável</strong> — fornecimento volátil e tarifas que mudam no meio do ano. Planejar virou reagir.</> },
              { codigo: "02", descricao: <><strong>Mão de obra qualificada escassa</strong> — a CNI aponta a falta de trabalhador qualificado entre os maiores entraves da indústria brasileira. O custo operacional sobe junto.</> },
              { codigo: "03", descricao: <><strong>Sistemas que não conversam</strong> — ERP, chão de fábrica e manutenção desconectados. O material não flui e a manutenção só reage à falha.</> },
              { codigo: "04", descricao: <><strong>Previsão de demanda falha</strong> — estoque em excesso num item, ruptura no outro.</> },
              { codigo: "05", descricao: <><strong>Ameaças cibernéticas</strong> — a indústria é o setor mais atacado por ransomware, e a dívida técnica dos sistemas legados é a porta de entrada.</> },
              { codigo: "06", descricao: <><strong>Riscos psicossociais sob fiscalização</strong> — desde 26 de maio de 2026, a NR-1 autua a empresa que não comprova a gestão desses riscos.</> },
            ]}
          />
          <DuasColunas>
            <div>
              <p className="rotulo">O que a indústria passa a exigir do PCP</p>
              <ul>
                <li>Previsão de demanda com IA e estoque otimizado</li>
                <li>Programação da produção com autonomia crescente</li>
                <li>Manutenção preditiva e monitoramento em tempo real por agentes de IA</li>
                <li>Oferta e demanda integradas, com digital twins para simular antes de executar</li>
              </ul>
            </div>
            <div>
              <p className="rotulo">Para onde a indústria vai — Indústria 5.0</p>
              <ul>
                <li>Centrada no humano, sustentável e resiliente — os três pilares definidos pela Comissão Europeia</li>
                <li>IA agêntica a serviço das pessoas, não no lugar delas</li>
                <li>Produção personalizada em massa, com menos parada de máquina e menos custo</li>
                <li>Colaboração humano-robô e resiliência a rupturas</li>
              </ul>
            </div>
          </DuasColunas>
          <p className="rotulo">O ponto cego</p>
          <ListaTecnica
            itens={[
              { codigo: "Brasil", descricao: <><strong>A indústria ainda não completou a 4.0</strong> — segundo a CNI, 74% das indústrias compraram máquinas novas em 2025, mas só 5% investiram em automação com tecnologias da Indústria 4.0.</> },
              { codigo: "Mercado", descricao: <><strong>A promessa de autonomia corre na frente da realidade</strong> — o Gartner projeta agentes de IA semiautônomos orquestrando 10% das operações-chave de produção só em 2030, e prevê o cancelamento de mais de 40% dos projetos de IA agêntica até o fim de 2027, por custo, valor incerto e falta de controle de risco.</> },
            ]}
          />
          <p>
            <strong>Autonomia sem arquitetura vira prejuízo.</strong> O framework GEIO define a
            arquitetura da decisão. O PDCAction a executa: a inteligência antecipa e recomenda, o
            humano aprova, a governança registra. A indústria avança para a Indústria 5.0 com
            autonomia controlada — nenhuma decisão crítica fica sem dono.
          </p>
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-camadas">
        <Envelope>
          <SecaoCabecalho
            rotulo="Como pensa"
            titulo="Três camadas de inteligência"
            tituloId="titulo-camadas"
            subtitulo="Cada camada entrega o insumo da seguinte. Nenhuma decisão crítica é executada sem validação humana."
          />
          <Grade>
            <div>
              <h3>Preditiva</h3>
              <p>Antecipa riscos operacionais antes que virem desvio, retrabalho ou parada.</p>
            </div>
            <div>
              <h3>Prescritiva</h3>
              <p>Recomenda a decisão mais compatível com a operação, com justificativa e prioridade.</p>
            </div>
            <div>
              <h3>Executiva supervisionada</h3>
              <p>Executa as decisões aprovadas, integrada aos sistemas que a empresa já usa.</p>
            </div>
          </Grade>
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-funcoes">
        <Envelope className="pilha-larga">
          <SecaoCabecalho rotulo="O que faz" titulo="Muito além de aplicar um método" tituloId="titulo-funcoes" />
          <ListaTecnica
            itens={[
              { codigo: "01", descricao: <><strong>Decisão estruturada por dados</strong> — organiza a decisão operacional que hoje vive em planilhas e mediação manual.</> },
              { codigo: "02", descricao: <><strong>Alertas inteligentes</strong> — sinaliza quando um indicador sobe, uma carga passa do limite ou um prazo se aproxima.</> },
              { codigo: "03", descricao: <><strong>Todos os dados do ERP em um só lugar</strong> — puxa os dados do ERP que a empresa já tem e os organiza para a decisão, sem substituir o sistema.</> },
              { codigo: "04", descricao: <><strong>Organização automática de documentos</strong> — classifica, renomeia e arquiva pastas e documentos da empresa num padrão único, com cada arquivo rastreável.</> },
              { codigo: "05", descricao: <><strong>Melhoria contínua digital</strong> — o ciclo PDCA e o Kaizen rodando dentro da operação, não em reuniões.</> },
              { codigo: "06", descricao: <><strong>Framework GEIO aplicado</strong> — recálculo contínuo de IIO e CCS por Campo de Ordem, base da <Link href="/varredura-in-company">Varredura</Link> feita por consultores licenciados.</> },
            ]}
          />
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-fluxo">
        <Envelope className="pilha-larga">
          <SecaoCabecalho
            rotulo="Em desenvolvimento"
            titulo="Como funciona, passo a passo"
            tituloId="titulo-fluxo"
            subtitulo="O motor já roda em protótipo. Este é o caminho de cada ordem e de cada tarefa dentro do PDCAction."
          />
          <ListaTecnica
            itens={[
              { codigo: "01", descricao: <><strong>Lê a operação</strong> — os sinais de cada ordem: atraso, cobertura de estoque, uso da capacidade, conflito de setup, falta de material crítico e bloqueio da qualidade.</> },
              { codigo: "02", descricao: <><strong>Mede a incompatibilidade</strong> — calcula IIO e CCS, classifica o risco em baixo, médio, alto ou crítico e escreve o motivo de cada classificação.</> },
              { codigo: "03", descricao: <><strong>Recomenda, em ordem de prioridade</strong> — rebalancear capacidade, antecipar material crítico, resequenciar ordens ou segurar a liberação. Cada ação vem com justificativa e efeito esperado.</> },
              { codigo: "04", descricao: <><strong>Veta antes do erro</strong> — em risco crítico, ativa a zona de veto e barra a decisão incompatível antes que ela chegue à operação, explicando por quê.</> },
              { codigo: "05", descricao: <><strong>Protege quem executa</strong> — cruza a exigência de cada tarefa com o limite de cada trabalhador e veta a alocação incompatível.</> },
              { codigo: "06", descricao: <><strong>Executa só com aprovação</strong> — o gestor aprova ou rejeita; só a ação aprovada segue para o ERP.</> },
              { codigo: "07", descricao: <><strong>Registra tudo</strong> — cada avaliação guarda a foto da operação naquele momento, e cada aprovação, rejeição e execução entra na trilha de auditoria.</> },
            ]}
          />
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-governanca">
        <Envelope className="pilha-larga">
          <SecaoCabecalho
            rotulo="Governança e compliance"
            titulo="Toda decisão tem dono, registro e regra"
            tituloId="titulo-governanca"
            subtitulo="A inteligência recomenda; a governança decide quem aprova, registra o porquê e impede que o erro volte."
          />
          <ListaTecnica
            itens={[
              { codigo: "01", descricao: <><strong>Validação humana obrigatória</strong> — nenhuma decisão crítica é executada, nem enviada ao ERP, sem aprovação registrada de um responsável.</> },
              { codigo: "02", descricao: <><strong>Trilha de auditoria</strong> — cada mudança em dados, documentos ou decisões fica registrada: o que mudou, quem efetuou, quando e com base em quê.</> },
              { codigo: "03", descricao: <><strong>Acesso por cargo</strong> — cada pessoa vê, decide e aprova conforme o seu cargo; só cargos habilitados validam e assinam artefatos sob o framework GEIO.</> },
              { codigo: "04", descricao: <><strong>Vetos Estruturais</strong> — regras de desenho que impedem a repetição do erro já identificado.</> },
              { codigo: "05", descricao: <><strong>Conformidade NR-1, cargo a cargo</strong> — o PDCAction é organizado por cargos e contempla todos os cargos da empresa, como exige a NR-1. A Carga Cognitiva Sistêmica (CCS) calculada vira registro documental da gestão de riscos psicossociais.</> },
            ]}
          />
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-para-quem">
        <Envelope>
          <SecaoCabecalho rotulo="Para quem" titulo="Operações que já têm dados, mas ainda decidem no improviso" tituloId="titulo-para-quem" />
          <Grade>
            <div>
              <h3>Indústrias</h3>
              <p>Pequeno, médio e grande porte, com operação produtiva ou logística complexa, que usam ERP mas ainda dependem de planilhas para decidir.</p>
            </div>
            <div>
              <h3>Gestores de operação</h3>
              <p>PCP, operações, supply chain e diretoria industrial responsáveis por eficiência e previsibilidade.</p>
            </div>
            <div>
              <h3>Consultores</h3>
              <p>Profissionais que atendem a indústria e aplicam o framework GEIO com o PDCAction.</p>
            </div>
          </Grade>
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-modelo">
        <Envelope className="pilha-larga">
          <SecaoCabecalho
            rotulo="Modelo"
            titulo="Business as a System, em nuvem"
            tituloId="titulo-modelo"
            subtitulo="Assinatura da plataforma em ambiente cloud, com implantação assistida, integração com ERP, suporte técnico e treinamento das equipes."
          />
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-visao">
        <Envelope className="pilha-larga">
          <SecaoCabecalho
            rotulo="Visão"
            titulo="O futuro digital twin da gestão"
            tituloId="titulo-visao"
            subtitulo="O PDCAction caminha para ser o gêmeo digital da gestão: uma réplica viva da operação, com seus processos, decisões e indicadores, onde cada decisão pode ser testada antes de chegar à operação real. A base já existe: cada avaliação guarda a foto da operação naquele momento, e esse histórico é o começo do gêmeo digital."
          />
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-interesse">
        <Envelope>
          <Pilha>
            <SecaoCabecalho
              rotulo="Em desenvolvimento"
              titulo="Lista de interesse"
              tituloId="titulo-interesse"
              subtitulo="O PDCAction está em desenvolvimento. Indústrias, consultores e parceiros podem entrar na lista de interesse e ser avisados no lançamento."
            />
            <Acao href={`mailto:${marca.email}?subject=${ASSUNTO}`}>Entrar na lista de interesse</Acao>
            <Nota className="espaco-acima-largo">
              Disponível agora:{" "}
              <Link href="/diagnostico-preliminar-parametrico">{produto.nome}</Link>.
            </Nota>
          </Pilha>
        </Envelope>
      </Secao>
    </>
  );
}
