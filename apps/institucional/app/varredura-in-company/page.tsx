import Link from "next/link";
import {
  Acao, Envelope, Grade, Heroi, ListaTecnica, Nota, Pilha, Secao, SecaoCabecalho, TabelaTecnica,
} from "@geio/ui";
import { marca, produto } from "@geio/tokens";
import { metadadosDaRota } from "@/conteudo/metadados";

export const metadata = metadadosDaRota({
  titulo: "Varredura Paramétrica In-Company",
  descricao:
    "Aplicação do framework GEIO na operação inteira, por consultores licenciados com o software PDCAction: IIO e CCS reais, evidência de conformidade NR-1 e Plano de Compatibilização.",
  caminho: "/varredura-in-company",
});

const ASSUNTO = encodeURIComponent("Varredura Paramétrica In-Company - framework GEIO com PDCAction");

export default function Varredura() {
  return (
    <>
      <Heroi>
        <Envelope>
          <Pilha>
            <p className="rotulo">Etapa 2 da sequência</p>
            <h1>Varredura Paramétrica In-Company</h1>
            <p className="subtitulo">
              Aplicação do framework GEIO na empresa inteira — causas-raiz, interfaces
              organizacionais, restrições estruturais e governança — aplicada por consultores licenciados, com o software PDCAction conduzindo o método.
            </p>
          </Pilha>
        </Envelope>
      </Heroi>

      <Secao rotuladaPor="titulo-fases">
        <Envelope>
          <SecaoCabecalho rotulo="Como funciona" titulo="Cinco fases, conduzidas pelo PDCAction" tituloId="titulo-fases" />
          <ListaTecnica
            itens={[
              { codigo: "Fase 1", descricao: <><strong>Alinhamento de escopo</strong> — mapeamento dos setores e macroprocessos cobertos, com enquadramento formal.</> },
              { codigo: "Fase 2", descricao: <><strong>Coleta de evidências</strong> — o consultor licenciado registra no PDCAction as entrevistas técnicas por setor, a observação de fluxo e as interfaces entre áreas.</> },
              { codigo: "Fase 3", descricao: <><strong>Diagnóstico</strong> — o PDCAction calcula o IIO e a CCS por setor e consolidado, aplicando os Críticos Invariáveis.</> },
              { codigo: "Fase 4", descricao: <><strong>Compatibilização</strong> — definição dos Vetos Estruturais e redesenho dos Campos de Ordem.</> },
              { codigo: "Fase 5", descricao: <><strong>Revisão estrutural</strong> — validação dos entregáveis no PDCAction, pelos critérios do framework GEIO, e assinatura do consultor licenciado.</> },
            ]}
          />
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-entregaveis">
        <Envelope>
          <SecaoCabecalho rotulo="Entregáveis" titulo="Três documentos gerados pelo PDCAction" tituloId="titulo-entregaveis" />
          <Grade>
            <div>
              <h3>Diagnóstico proprietário</h3>
              <p>IIO e CCS calculados sobre dados reais da sua operação, com abertura por setor.</p>
            </div>
            <div>
              <h3>Evidência de conformidade NR-1</h3>
              <p>Documentação da carga cognitiva sistêmica como registro formal de gestão de risco psicossocial.</p>
            </div>
            <div>
              <h3>Plano de Compatibilização</h3>
              <p>Ações priorizadas, responsáveis, prazos e forma de verificação de eficácia.</p>
            </div>
          </Grade>
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-investimento">
        <Envelope className="pilha-larga">
          <SecaoCabecalho
            rotulo="Investimento"
            titulo="Escalonado por porte da operação"
            tituloId="titulo-investimento"
            subtitulo="O enquadramento é definido pelo número de setores e macroprocessos cobertos, na fase de alinhamento de escopo."
          />
          <TabelaTecnica
            colunas={["Escopo", "Cobertura", "Investimento"]}
            linhas={[
              ["Reduzido", "Até 3 setores", "R$ 12.000"],
              ["Intermediário", "4 a 6 setores", "R$ 18.000"],
              ["Amplo", "7+ setores ou múltiplas plantas", "Sob consulta"],
            ]}
          />
          <Nota>
            A Varredura é aplicada por consultores licenciados GEIO, com o software PDCAction (em
            desenvolvimento). O primeiro passo da indústria é o{" "}
            <Link href="/diagnostico-preliminar-parametrico">{produto.nome}</Link>.
          </Nota>
        </Envelope>
      </Secao>

      <Secao rotuladaPor="titulo-solicitacao">
        <Envelope>
          <Pilha>
            <SecaoCabecalho
              rotulo="Solicitação"
              titulo="Agendamento por e-mail"
              tituloId="titulo-solicitacao"
              subtitulo="Informe o número de setores e o segmento da sua indústria. O enquadramento e o cronograma vêm na resposta."
            />
            <Acao href={`mailto:${marca.email}?subject=${ASSUNTO}`}>Solicitar por e-mail</Acao>
            <Nota className="espaco-acima-largo">
              É consultor e quer aplicar o framework GEIO com o PDCAction? Escreva para{" "}
              <a href={`mailto:${marca.email}?subject=${encodeURIComponent("Consultor - framework GEIO com PDCAction")}`}>{marca.email}</a>.
            </Nota>
            <Nota>
              Empresas que concluem a Varredura têm acesso à{" "}
              <Link href="/implantacao-e-integracao">Implantação e Integração</Link>, que executa o
              Plano de Compatibilização na operação real.
            </Nota>
          </Pilha>
        </Envelope>
      </Secao>
    </>
  );
}
