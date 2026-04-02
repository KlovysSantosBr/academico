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
        institution: document.getElementById('institution').value.trim(),
        title: document.getElementById('title').value.trim(),
        author: document.getElementById('author').value.trim(),
        advisor: document.getElementById('advisor').value.trim(),
        city: document.getElementById('city').value.trim(),
        year: document.getElementById('year').value.trim(),
        abstract: document.getElementById('abstract').value.trim(),
        keywords: document.getElementById('keywords').value.trim(),
        introduction: document.getElementById('introduction').value.trim(),
        objectives: document.getElementById('objectives').value.trim(),
        specificObjectives: document.getElementById('specificObjectives').value.trim(),
        justification: document.getElementById('justification').value.trim(),
        bibliographicReview: document.getElementById('bibliographicReview').value.trim(),
        methodology: document.getElementById('methodology').value.trim(),
        resources: document.getElementById('resources').value.trim(),
        timeline: document.getElementById('timeline').value.trim(),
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
                        .cover { text-align: center; }
                        .cover-element { margin: 40px 0; }
                        .cover-title { font-size: 16px; font-weight: bold; margin: 60px 0; }
                        .cover-text { font-size: 12px; margin: 20px 0; }
                        .cover-footer { margin-top: 100px; font-size: 12px; }
                        .title { font-size: 16px; font-weight: bold; margin: 20px 0 10px; }
                        .section-title { font-weight: bold; font-size: 13px; margin-top: 15px; margin-bottom: 10px; border-bottom: 1px solid #999; }
                        .section-content { font-size: 11px; text-align: justify; margin-bottom: 10px; line-height: 1.6; }
                        .centered { text-align: center; }
                    </style>
                </head>
                <body>
                    <!-- CAPA -->
                    <div class="cover">
                        <div class="cover-element" style="margin-top: 60px;">${escapeHtml(data.institution)}</div>
                        <div class="cover-title">${escapeHtml(data.title)}</div>
                        <div class="cover-text">${escapeHtml(data.author)}</div>
                        <div class="cover-text"><em>Orientador: ${escapeHtml(data.advisor)}</em></div>
                        <div class="cover-footer">
                            ${escapeHtml(data.city)}<br>
                            ${escapeHtml(data.year)}
                        </div>
                    </div>

                    <!-- RESUMO -->
                    <div class="page-break">
                        <div class="section-title">Resumo</div>
                        <div class="section-content">${escapeHtml(data.abstract)}</div>
                        <div class="section-title">Palavras-chave</div>
                        <div class="section-content">${escapeHtml(data.keywords)}</div>
                    </div>

                    <!-- INTRODUÇÃO -->
                    <div class="page-break">
                        <div class="section-title">1. Introdução</div>
                        <div class="section-content">${escapeHtml(data.introduction)}</div>
                    </div>

                    <!-- OBJETIVOS -->
                    <div class="page-break">
                        <div class="section-title">2. Objetivos</div>
                        <div class="section-title" style="font-size: 11px; border: none;">2.1 Objetivo Geral</div>
                        <div class="section-content">${escapeHtml(data.objectives)}</div>
                        <div class="section-title" style="font-size: 11px; border: none;">2.2 Objetivos Específicos</div>
                        <div class="section-content">${escapeHtml(data.specificObjectives).replace(/\n/g, '<br>')}</div>
                    </div>

                    <!-- JUSTIFICATIVA -->
                    <div class="page-break">
                        <div class="section-title">3. Justificativa</div>
                        <div class="section-content">${escapeHtml(data.justification)}</div>
                    </div>

                    <!-- REVISÃO BIBLIOGRÁFICA -->
                    <div class="page-break">
                        <div class="section-title">4. Revisão Bibliográfica</div>
                        <div class="section-content">${escapeHtml(data.bibliographicReview)}</div>
                    </div>

                    <!-- METODOLOGIA -->
                    <div class="page-break">
                        <div class="section-title">5. Metodologia Proposta</div>
                        <div class="section-content">${escapeHtml(data.methodology)}</div>
                        ${data.resources ? `<div class="section-title" style="font-size: 11px; border: none;">5.1 Recursos</div>
                        <div class="section-content">${escapeHtml(data.resources)}</div>` : ''}
                    </div>

                    <!-- CRONOGRAMA -->
                    ${data.timeline ? `<div class="page-break">
                        <div class="section-title">6. Cronograma Preliminar</div>
                        <div class="section-content">${escapeHtml(data.timeline)}</div>
                    </div>` : ''}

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
            filename: `pre-projeto_${data.title.replace(/\s+/g, '_').substring(0, 30)}.pdf`,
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
        for (let i = 0; i < 5; i++) paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(new Paragraph({
            text: data.institution,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 }
        }));
        for (let i = 0; i < 3; i++) paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(new Paragraph({
            text: data.title,
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 }
        }));
        paragraphs.push(new Paragraph({
            text: data.author,
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            pageBreakBefore: true
        }));
        paragraphs.push(new Paragraph({
            text: `Orientador: ${data.advisor}`,
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 }
        }));
        paragraphs.push(new Paragraph({
            text: `${data.city}, ${data.year}`,
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 }
        }));

        // Resumo
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Resumo',
            heading: HeadingLevel.HEADING_1,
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

        // Introdução
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: '1. Introdução',
            heading: HeadingLevel.HEADING_1,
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
            text: '2. Objetivos',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: '2.1 Objetivo Geral',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 100, after: 50 }
        }));
        paragraphs.push(new Paragraph({
            text: data.objectives,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: '2.2 Objetivos Específicos',
            heading: HeadingLevel.HEADING_2,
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

        // Justificativa
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: '3. Justificativa',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.justification,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Revisão Bibliográfica
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: '4. Revisão Bibliográfica',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.bibliographicReview,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 200 }
        }));

        // Metodologia
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: '5. Metodologia Proposta',
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 200, after: 100 }
        }));
        paragraphs.push(new Paragraph({
            text: data.methodology,
            alignment: AlignmentType.JUSTIFIED,
            spacing: { after: 100 }
        }));
        if (data.resources) {
            paragraphs.push(new Paragraph({
                text: '5.1 Recursos',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 100, after: 50 }
            }));
            paragraphs.push(new Paragraph({
                text: data.resources,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 100 }
            }));
        }

        // Cronograma
        if (data.timeline) {
            paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
            paragraphs.push(new Paragraph({
                text: '6. Cronograma Preliminar',
                heading: HeadingLevel.HEADING_1,
                spacing: { before: 200, after: 100 }
            }));
            paragraphs.push(new Paragraph({
                text: data.timeline,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            }));
        }

        // Referências
        paragraphs.push(new Paragraph({ text: '', pageBreakBefore: true }));
        paragraphs.push(new Paragraph({
            text: 'Referências Bibliográficas',
            heading: HeadingLevel.HEADING_1,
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
            link.download = `pre-projeto_${data.title.replace(/\s+/g, '_').substring(0, 30)}.docx`;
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
