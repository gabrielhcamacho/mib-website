import { chromium } from '@playwright/test';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType, PageBreak, BorderStyle } from 'docx';
import fs from 'fs';
import path from 'path';

const OUTPUT_DIR = path.join(process.cwd(), 'assets');
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

async function generatePDF() {
    console.log('Gerando PDF...');
    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Navigate to the presentation page
    // We assume the dev server is running on port 3000
    try {
        await page.goto('http://localhost:3000/proposta/construtora', { waitUntil: 'networkidle' });

        // Add a small delay to ensure animations/gradients are stable
        await page.waitForTimeout(2000);

        await page.pdf({
            path: path.join(OUTPUT_DIR, 'proposta-construtora.pdf'),
            format: 'A4',
            printBackground: true,
            margin: {
                top: '0px',
                right: '0px',
                bottom: '0px',
                left: '0px'
            }
        });
        console.log('PDF gerado com sucesso: assets/proposta-construtora.pdf');
    } catch (error) {
        console.error('Erro ao gerar PDF (certifique-se que o npm run dev está rodando):', error.message);
    } finally {
        await browser.close();
    }
}

async function generateDOCX() {
    console.log('Gerando DOCX...');

    // Define the content manually based on the page code
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                // Slide 1 - Capa
                new Paragraph({
                    text: "MIB",
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    text: "Make It Better",
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({ text: "", spacing: { before: 400 } }),
                new Paragraph({
                    text: "Software sob Medida para Construtoras",
                    heading: HeadingLevel.HEADING_2,
                    alignment: AlignmentType.CENTER,
                }),
                new Paragraph({
                    text: "Proposta Comercial de Desenvolvimento",
                    alignment: AlignmentType.CENTER,
                }),
                new PageBreak(),

                // Slide 2 - O Desafio
                new Paragraph({
                    text: "O Desafio",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({
                    text: "Construtoras enfrentam desafios complexos diariamente.",
                }),
                new Paragraph({ text: "" }),
                new Paragraph({ text: "• Gestão de Obras Fragmentada: Planilhas espalhadas, informações desatualizadas e dificuldade em acompanhar múltiplos projetos simultaneamente." }),
                new Paragraph({ text: "• Controle Financeiro Manual: Fluxo de caixa complexo, medições trabalhosas e dificuldade em prever custos e identificar desvios." }),
                new Paragraph({ text: "• Comunicação Ineficiente: Informações que não chegam a tempo, retrabalho por falta de alinhamento entre escritório e canteiro." }),
                new Paragraph({ text: "• Documentação Desorganizada: Contratos, projetos e documentos difíceis de localizar, gerando atrasos e riscos de conformidade." }),
                new PageBreak(),

                // Slide 3 - A Solução
                new Paragraph({
                    text: "A Solução",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({
                    text: "Software que entende o seu jeito de construir.",
                }),
                new Paragraph({
                    text: "Desenvolvemos sistemas personalizados que se adaptam aos seus processos, não o contrário. Tecnologia que trabalha para você.",
                }),
                new Paragraph({ text: "" }),
                new Paragraph({ text: "01. Diagnóstico Profundo: Mapeamos todos os seus processos, identificamos gargalos e definimos prioridades antes de escrever qualquer código." }),
                new Paragraph({ text: "02. Desenvolvimento Sob Medida: Construímos uma solução que se encaixa perfeitamente na sua operação, integrando com o que você já usa." }),
                new Paragraph({ text: "03. Implementação Gradual: Implantação em fases, com treinamento e suporte contínuo para garantir adoção real da equipe." }),
                new PageBreak(),

                // Slide 4 - Resultados Concretos
                new Paragraph({
                    text: "Resultados Concretos",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({
                    text: "Transformação real na sua operação.",
                }),
                new Paragraph({ text: "" }),
                new Paragraph({ text: "• 40% Redução de retrabalho" }),
                new Paragraph({ text: "• 60% Menos tempo em relatórios" }),
                new Paragraph({ text: "• 3x Agilidade nas decisões" }),
                new Paragraph({ text: "• 100% Visibilidade das obras" }),
                new PageBreak(),

                // Slide 5 - Nossos Serviços
                new Paragraph({
                    text: "Nossos Serviços",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({ text: "" }),
                new Paragraph({ text: "1. Sistema de Gestão de Obras: Acompanhamento completo de cronogramas, tarefas, equipes e materiais em tempo real." }),
                new Paragraph({ text: "2. Controle Financeiro: Fluxo de caixa, orçamentos, medições e gestão de contratos em uma única plataforma." }),
                new Paragraph({ text: "3. App para Canteiro: Aplicativo mobile para registros, fotos, diário de obra e comunicação com o escritório." }),
                new Paragraph({ text: "4. Portal do Cliente: Plataforma para clientes acompanharem a evolução da obra com fotos e relatórios." }),
                new Paragraph({ text: "5. Integrações: Conexão com ERPs, sistemas de RH, contabilidade e outras ferramentas já utilizadas." }),
                new Paragraph({ text: "6. Dashboards e BI: Painéis de indicadores para acompanhar performance e tomar decisões baseadas em dados." }),
                new PageBreak(),

                // Slide 6 - Metodologia
                new Paragraph({
                    text: "Como Trabalhamos",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({ text: "" }),
                new Paragraph({ text: "Fase 1 - Discovery (1-2 semanas): Imersão no seu negócio: entrevistas, mapeamento de processos e definição de escopo." }),
                new Paragraph({ text: "Fase 2 - Planejamento (1 semana): Arquitetura da solução, definição de tecnologias e cronograma detalhado." }),
                new Paragraph({ text: "Fase 3 - Desenvolvimento (8-16 semanas): Construção em sprints com entregas parciais, revisões e ajustes contínuos." }),
                new Paragraph({ text: "Fase 4 - Implantação (2-4 semanas): Deploy, treinamento da equipe, migração de dados e acompanhamento inicial." }),
                new PageBreak(),

                // Slide 7 - Por que a MIB
                new Paragraph({
                    text: "Por que a MIB",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({ text: "• Foco no seu negócio: Não vendemos software de prateleira. Cada linha de código é pensada para resolver o SEU problema." }),
                new Paragraph({ text: "• Time senior: Equipe experiente que já desenvolveu sistemas para grandes construtoras e incorporadoras." }),
                new Paragraph({ text: "• Comunicação transparente: Você acompanha cada etapa do desenvolvimento com relatórios semanais e demos frequentes." }),
                new Paragraph({ text: "" }),
                new Paragraph({
                    text: "\"Acreditamos que tecnologia bem aplicada transforma negócios. Nosso compromisso é entregar soluções que realmente funcionam no dia a dia.\"",
                    italics: true,
                }),
                new PageBreak(),

                // Slide 8 - Próximos Passos
                new Paragraph({
                    text: "Próximos Passos",
                    heading: HeadingLevel.HEADING_2,
                }),
                new Paragraph({ text: "1. Conversa inicial: 30 min para entender seus desafios" }),
                new Paragraph({ text: "2. Proposta detalhada: Escopo, prazo e investimento" }),
                new Paragraph({ text: "3. Início do projeto: Kickoff e primeiras entregas" }),
                new Paragraph({ text: "" }),
                new Paragraph({ text: "Fale conosco:" }),
                new Paragraph({ text: "E-mail: contato@makeitbetter.com.br" }),
                new Paragraph({ text: "Site: makeitbetter.com.br" }),
            ],
        }],
    });

    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(path.join(OUTPUT_DIR, 'proposta-construtora.docx'), buffer);
    console.log('DOCX gerado com sucesso: assets/proposta-construtora.docx');
}

async function main() {
    await generatePDF();
    await generateDOCX();
}

main().catch(err => console.error(err));
