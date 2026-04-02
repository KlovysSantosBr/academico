// Elementos
const messageElement = document.getElementById('message');
const form = document.getElementById('articleForm');
const generatePDFBtn = document.getElementById('generatePDF');
const generateWordBtn = document.getElementById('generateWord');

// Mostrar mensagem
function showMessage(message, type = 'success') {
    messageElement.textContent = message;
    messageElement.classList.remove('hidden', 'success', 'error');
    messageElement.classList.add(type);
    setTimeout(() => {
        messageElement.classList.add('hidden');
    }, 4000);
}

// Validar formulário
function validateForm() {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    });

    return isValid;
}

// Obter dados
function getFormData() {
    return {
        coverInstitution: document.getElementById('coverInstitution').value.trim(),
        coverTitle: document.getElementById('coverTitle').value.trim(),
        coverAuthor: document.getElementById('coverAuthor').value.trim(),
        coverCity: document.getElementById('coverCity').value.trim(),
        coverYear: document.getElementById('coverYear').value.trim(),
        backcoverInstitution: document.getElementById('backcoverInstitution').value.trim(),
        backcoverTitle: document.getElementById('backcoverTitle').value.trim(),
        backcoverAuthor: document.getElementById('backcoverAuthor').value.trim(),
        backcoverDescription: document.getElementById('backcoverDescription').value.trim(),
        backcoverCity: document.getElementById('backcoverCity').value.trim(),
        backcoverYear: document.getElementById('backcoverYear').value.trim(),
        boardTitle: document.getElementById('boardTitle').value.trim(),
        boardAuthor: document.getElementById('boardAuthor').value.trim(),
        professor1: document.getElementById('professor1').value.trim(),
        professor2: document.getElementById('professor2').value.trim(),
        professor3: document.getElementById('professor3').value.trim(),
        professor4: document.getElementById('professor4').value.trim(),
        professor5: document.getElementById('professor5').value.trim(),
        acknowledgments: document.getElementById('acknowledgments').value.trim(),
        abstract: document.getElementById('abstract').value.trim(),
        keywords: document.getElementById('keywords').value.trim(),
        bibliographicReview: document.getElementById('bibliographicReview').value.trim(),
        introduction: document.getElementById('introduction').value.trim(),
        objectives: document.getElementById('objectives').value.trim(),
        specificObjectives: document.getElementById('specificObjectives').value.trim(),
        methodology: document.getElementById('methodology').value.trim(),
        results: document.getElementById('results').value.trim(),
        discussion: document.getElementById('discussion').value.trim(),
        contributions: document.getElementById('contributions').value.trim(),
        conclusion: document.getElementById('conclusion').value.trim(),
        references: document.getElementById('references').value.trim(),
    };
}

// Escape HTML
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Gerar PDF
async function generatePDF() {
    if (!validateForm()) {
        showMessage('❌ Preencha todos os campos obrigatórios!', 'error');
        return;
    }

    const data = getFormData();
    generatePDFBtn.disabled = true;
    generatePDFBtn.textContent = '⏳ Gerando PDF...';

    try {
        const htmlContent = `
            <html>
                <head>
                    <meta charset="UTF-8">
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.5; color: #333; margin: 40px; }
                        .page-break { page-break-after: always; margin-bottom: 40px; }
                        .cover { text-align: center; margin-top: 100px; }
                        .cover-element { margin: 50px 0; }
                        .cover-title { font-size: 18px; font-weight: bold; }
                        .cover-author { font-size: 14px; margin-top: 80px; }
                        .cover-footer { margin-top: 150px; font-size: 12px; }
                        .title { text-align: center; font-size: 18px; font-weight: bold; margin-bottom: 10px; }
                        .section-title { font-weight: bold; font-size: 14px; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #333; }
                        .section-content { font-size: 11px; text-align: justify; margin-bottom: 10px; line-height: 1.6; }
                        .professor-line { margin: 30px 0 0 200px; }
                        .centered { text-align: center; }
                    </style>
                </head>
                <body>
                    <!-- CAPA -->
                    <div class="page-break cover">
                        <div class="cover-element">${escapeHtml(data.coverInstitution)}</div>
                        <div class="cover-element cover-title">${escapeHtml(data.coverTitle)}</div>
                        <div class="cover-author">${escapeHtml(data.coverAuthor)}</div>
                        <div class="cover-footer">
                            ${escapeHtml(data.coverCity)}<br>
                            ${escapeHtml(data.coverYear)}
                        </div>
                    </div>

                    <!-- CONTRACAPA -->
                    <div class="page-break cover">
                        <div class="cover-element">${escapeHtml(data.backcoverInstitution)}</div>
                        <div class="cover-element cover-title">${escapeHtml(data.backcoverTitle)}</div>
                        <div class="cover-author">${escapeHtml(data.backcoverAuthor)}</div>
                        <div class="section-content" style="text-align: center; margin-top: 50px;">
                            ${escapeHtml(data.backcoverDescription)}
                        </div>
                        <div class="cover-footer">
                            ${escapeHtml(data.backcoverCity)}<br>
                            ${escapeHtml(data.backcoverYear)}
                        </div>
                    </div>

                    <!-- BANCA -->
                    <div class="page-break">
                        <div class="centered cover-title">${escapeHtml(data.boardTitle)}</div>
                        <div class="centered cover-author" style="margin-top: 80px;">${escapeHtml(data.boardAuthor)}</div>
                        <div style="margin-top: 100px;">
                            <div class="professor-line">_________________________________<br>${escapeHtml(data.professor1)}</div>
                            <div class="professor-line">_________________________________<br>${escapeHtml(data.professor2)}</div>
                            <div class="professor-line">_________________________________<br>${escapeHtml(data.professor3)}</div>
                            ${data.professor4 ? `<div class="professor-line">_________________________________<br>${escapeHtml(data.professor4)}</div>` : ''}
                            ${data.professor5 ? `<div class="professor-line">_________________________________<br>${escapeHtml(data.professor5)}</div>` : ''}
                        </div>
                    </div>

                    ${data.acknowledgments ? `<div class="page-break">
                        <div class="section-title">Agradecimentos</div>
                        <div class="section-content">${escapeHtml(data.acknowledgments)}</div>
                    </div>` : ''}

                    <!-- RESUMO -->
                    <div class="page-break">
                        <div class="section-title">Resumo</div>
                        <div class="section-content">${escapeHtml(data.abstract)}</div>
                        <div class="section-title">Palavras-chave</div>
                        <div class="section-content">${escapeHtml(data.keywords)}</div>
                    </div>

                    <!-- REVISÃO BIBLIOGRÁFICA -->
                    <div class="page-break">
                        <div class="section-title">Revisão Bibliográfica</div>
                        <div class="section-content">${escapeHtml(data.bibliographicReview)}</div>
                    </div>

                    <!-- INTRODUÇÃO -->
                    <div class="page-break">
                        <div class="section-title">Introdução</div>
                        <div class="section-content">${escapeHtml(data.introduction)}</div>
                    </div>

                    <!-- OBJETIVOS -->
                    <div class="page-break">
                        <div class="section-title">Objetivos</div>
                        <div class="section-title" style="font-size: 12px;">Objetivo Geral</div>
                        <div class="section-content">${escapeHtml(data.objectives)}</div>
                        <div class="section-title" style="font-size: 12px;">Objetivos Específicos</div>
                        <div class="section-content">${escapeHtml(data.specificObjectives).replace(/\n/g, '<br>')}</div>
                    </div>

                    <!-- METODOLOGIA -->
                    <div class="page-break">
                        <div class="section-title">Metodologia</div>
                        <div class="section-content">${escapeHtml(data.methodology)}</div>
                    </div>

                    <!-- RESULTADOS -->
                    <div class="page-break">
                        <div class="section-title">Resultados</div>
                        <div class="section-content">${escapeHtml(data.results)}</div>
                    </div>

                    <!-- DISCUSSÃO -->
                    <div class="page-break">
                        <div class="section-title">Discussão</div>
                        <div class="section-content">${escapeHtml(data.discussion)}</div>
                    </div>

                    <!-- CONTRIBUIÇÕES ORIGINAIS -->
                    <div class="page-break">
                        <div class="section-title">Contribuições Originais</div>
                        <div class="section-content">${escapeHtml(data.contributions)}</div>
                    </div>

                    <!-- CONCLUSÃO -->
                    <div class="page-break">
                        <div class="section-title">Conclusão</div>
                        <div class="section-content">${escapeHtml(data.conclusion)}</div>
                    </div>

                    <!-- REFERÊNCIAS -->
                    <div class="page-break">
                        <div class="section-title">Referências Bibliográficas</div>
                        <div class="section-content">${escapeHtml(data.references).replace(/\n/g, '<br>')}</div>
                    </div>
                </body>
            </html>
        `;

        const element = document.createElement('div');
        element.innerHTML = htmlContent;

        const options = {
            margin: 10,
            filename: `tese_${data.coverTitle.replace(/\s+/g, '_').substring(0, 30)}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
        };

        html2pdf().set(options).from(element).save();
        showMessage('✅ PDF gerado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro:', error);
        showMessage('❌ Erro ao gerar PDF.', 'error');
    } finally {
        generatePDFBtn.disabled = false;
        generatePDFBtn.textContent = '📥 Baixar em PDF';
    }
}

// Gerar Word
async function generateWord() {
    if (!validateForm()) {
        showMessage('❌ Preencha todos os campos obrigatórios!', 'error');
        return;
    }

    const data = getFormData();
    generateWordBtn.disabled = true;
    generateWordBtn.textContent = '⏳ Gerando Word...';

    try {
        const { Document, Packer, Paragraph, HeadingLevel, AlignmentType } = window.docx;
        const paragraphs = [];

        // Capa
        for (let i = 0; i < 8; i++) paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(new Paragraph({
            text: data.coverInstitution,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 }
        }));
        for (let i = 0; i < 3; i++) paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(new Paragraph({
            text: data.coverTitle,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 500 }
        }));
        for (let i = 0; i < 3; i++) paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(new Paragraph({
            text: data.coverAuthor,
            alignment: AlignmentType.CENTER,
            spacing: { after: 600 },
            pageBreakBefore: true
        }));

        // Contracapa
        for (let i = 0; i < 5; i++) paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(new Paragraph({
            text: data.backcoverInstitution,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 }
        }));
        paragraphs.push(new Paragraph({
            text: data.backcoverTitle,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 }
        }));
        paragraphs.push(new Paragraph({
            text: data.backcoverAuthor,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 }
        }));
        paragraphs.push(new Paragraph({
            text: data.backcoverDescription,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
            pageBreakBefore: true
        }));

        // Conteúdo principal (com quebras)
        if (data.acknowledgments) {
            paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
            paragraphs.push(new Paragraph({
                text: 'Agradecimentos',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }));
            paragraphs.push(new Paragraph({
                text: data.acknowledgments,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            }));
        }

        // Resumo
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Resumo',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.abstract,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: `Palavras-chave: ${data.keywords}`,
            spacing: { after: 200 },
            italics: true
        }));

        // Revisão Bibliográfica
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Revisão Bibliográfica',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.bibliographicReview,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Introdução
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Introdução',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.introduction,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Objetivos
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Objetivos',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: 'Objetivo Geral',
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 100, after: 50 }
        }));
        paragraphs.push(new Paragraph({
            text: data.objectives,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: 'Objetivos Específicos',
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 100, after: 50 }
        }));
        data.specificObjectives.split('\n').forEach(obj => {
            if (obj.trim()) {
                paragraphs.push(new Paragraph({
                    text: `• ${obj.trim()}`,
                    spacing: { after: 50 }
                }));
            }
        });

        // Metodologia
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Metodologia',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.methodology,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Resultados
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Resultados',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.results,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Discussão
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Discussão',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.discussion,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Contribuições Originais
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Contribuições Originais',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.contributions,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Conclusão
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Conclusão',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.conclusion,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Referências
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Referências Bibliográficas',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 100 }
        }));
        data.references.split('\n').forEach(ref => {
            if (ref.trim()) {
                paragraphs.push(new Paragraph({
                    text: `• ${ref.trim()}`,
                    spacing: { after: 50 }
                }));
            }
        });

        const doc = new Document({ sections: [{ children: paragraphs }] });
        Packer.toBlob(doc).then(blob => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `tese_${data.coverTitle.replace(/\s+/g, '_').substring(0, 30)}.docx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            showMessage('✅ Word gerado com sucesso!', 'success');
        });
    } catch (error) {
        console.error('Erro:', error);
        showMessage('❌ Erro ao gerar Word.', 'error');
    } finally {
        generateWordBtn.disabled = false;
        generateWordBtn.textContent = '📄 Baixar em Word';
    }
}

// Event listeners
generatePDFBtn.addEventListener('click', generatePDF);
generateWordBtn.addEventListener('click', generateWord);

form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
        if (field.value.trim()) {
            field.classList.remove('error');
        }
    });
});

const style = document.createElement('style');
style.textContent = `
    input[required].error,
    textarea[required].error {
        border-color: #e74c3c !important;
        background-color: #fadbd8 !important;
    }
`;
document.head.appendChild(style);
