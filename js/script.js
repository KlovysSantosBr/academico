// Elemento da mensagem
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

// Obter dados do formulário
function getFormData() {
    return {
        // CAPA
        coverInstitution: document.getElementById('coverInstitution').value.trim(),
        coverTitle: document.getElementById('coverTitle').value.trim(),
        coverAuthor: document.getElementById('coverAuthor').value.trim(),
        coverCity: document.getElementById('coverCity').value.trim(),
        coverYear: document.getElementById('coverYear').value.trim(),
        // CONTRACAPA
        backcoverInstitution: document.getElementById('backcoverInstitution').value.trim(),
        backcoverTitle: document.getElementById('backcoverTitle').value.trim(),
        backcoverAuthor: document.getElementById('backcoverAuthor').value.trim(),
        backcoverDescription: document.getElementById('backcoverDescription').value.trim(),
        backcoverCity: document.getElementById('backcoverCity').value.trim(),
        backcoverYear: document.getElementById('backcoverYear').value.trim(),
        // BANCA
        boardTitle: document.getElementById('boardTitle').value.trim(),
        boardAuthor: document.getElementById('boardAuthor').value.trim(),
        professor1: document.getElementById('professor1').value.trim(),
        professor2: document.getElementById('professor2').value.trim(),
        professor3: document.getElementById('professor3').value.trim(),
        professor4: document.getElementById('professor4').value.trim(),
        // AGRADECIMENTOS
        acknowledgments: document.getElementById('acknowledgments').value.trim(),
        // OBJETIVOS
        objectives: document.getElementById('objectives').value.trim(),
        generalObjectives: document.getElementById('generalObjectives').value.trim(),
        specificObjectives: document.getElementById('specificObjectives').value.trim(),
        // JUSTIFICATIVA
        justification: document.getElementById('justification').value.trim(),
        // REVISÃO BIBLIOGRÁFICA
        bibliographicReview: document.getElementById('bibliographicReview').value.trim(),
        // INFORMAÇÕES BÁSICAS
        title: document.getElementById('title').value.trim(),
        authors: document.getElementById('authors').value.trim(),
        affiliation: document.getElementById('affiliation').value.trim(),
        abstract: document.getElementById('abstract').value.trim(),
        keywords: document.getElementById('keywords').value.trim(),
        introduction: document.getElementById('introduction').value.trim(),
        methodology: document.getElementById('methodology').value.trim(),
        results: document.getElementById('results').value.trim(),
        discussion: document.getElementById('discussion').value.trim(),
        conclusion: document.getElementById('conclusion').value.trim(),
        references: document.getElementById('references').value.trim(),
    };
}

// Escape HTML para evitar XSS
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

// Gerar PDF com todas as seções ABNT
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
                        .title { text-align: center; font-size: 20px; font-weight: bold; margin-bottom: 10px; }
                        .authors { text-align: center; font-size: 12px; margin-bottom: 20px; }
                        .section-title { font-weight: bold; font-size: 14px; margin-top: 20px; margin-bottom: 10px; border-bottom: 2px solid #333; }
                        .section-content { font-size: 11px; text-align: justify; margin-bottom: 10px; line-height: 1.6; }
                        .keywords { font-size: 10px; font-style: italic; }
                        .professors { font-size: 11px; margin-top: 20px; }
                        .professor-line { margin: 30px 0 0 200px; }
                        p { margin: 10px 0; }
                        .centered { text-align: center; }
                    </style>
                </head>
                <body>
                    <!-- PRIMEIRA PÁGINA: CAPA -->
                    <div class="page-break cover">
                        <div class="cover-element">${escapeHtml(data.coverInstitution)}</div>
                        <div class="cover-element cover-title">${escapeHtml(data.coverTitle)}</div>
                        <div class="cover-author">${escapeHtml(data.coverAuthor)}</div>
                        <div class="cover-footer">
                            ${escapeHtml(data.coverCity)}<br>
                            ${escapeHtml(data.coverYear)}
                        </div>
                    </div>

                    <!-- SEGUNDA PÁGINA: CONTRACAPA -->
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

                    <!-- TERCEIRA PÁGINA: BANCA EXAMINADORA -->
                    <div class="page-break">
                        <div class="centered cover-title">${escapeHtml(data.boardTitle)}</div>
                        <div class="centered cover-author" style="margin-top: 80px;">${escapeHtml(data.boardAuthor)}</div>
                        <div class="professors" style="margin-top: 100px;">
                            <div class="professor-line">_________________________________<br>${escapeHtml(data.professor1)}</div>
                            <div class="professor-line">_________________________________<br>${escapeHtml(data.professor2)}</div>
                            ${data.professor3 ? `<div class="professor-line">_________________________________<br>${escapeHtml(data.professor3)}</div>` : ''}
                            ${data.professor4 ? `<div class="professor-line">_________________________________<br>${escapeHtml(data.professor4)}</div>` : ''}
                        </div>
                    </div>

                    <!-- AGRADECIMENTOS -->
                    ${data.acknowledgments ? `<div class="page-break">
                        <div class="section-title">Agradecimentos</div>
                        <div class="section-content">${escapeHtml(data.acknowledgments)}</div>
                    </div>` : ''}

                    <!-- OBJETIVOS -->
                    <div class="page-break">
                        <div class="section-title">Objetivos</div>
                        <div class="section-content">${escapeHtml(data.objectives)}</div>
                        <div class="section-title">Objetivos Gerais</div>
                        <div class="section-content">${escapeHtml(data.generalObjectives)}</div>
                        <div class="section-title">Objetivos Específicos</div>
                        <div class="section-content">${escapeHtml(data.specificObjectives).replace(/\n/g, '<br>')}</div>
                    </div>

                    <!-- JUSTIFICATIVA -->
                    <div class="page-break">
                        <div class="section-title">Justificativa</div>
                        <div class="section-content">${escapeHtml(data.justification)}</div>
                    </div>

                    <!-- REVISÃO BIBLIOGRÁFICA -->
                    <div class="page-break">
                        <div class="section-title">Revisão Bibliográfica</div>
                        <div class="section-content">${escapeHtml(data.bibliographicReview)}</div>
                    </div>

                    <!-- CONTEÚDO PRINCIPAL -->
                    <div class="page-break">
                        <div class="title">${escapeHtml(data.title)}</div>
                        <div class="authors">
                            <strong>Autores:</strong> ${escapeHtml(data.authors)}<br>
                            <strong>Afiliação:</strong> ${escapeHtml(data.affiliation)}
                        </div>

                        <div class="section-title">Resumo (Abstract)</div>
                        <div class="section-content">${escapeHtml(data.abstract)}</div>
                        <div class="keywords"><strong>Palavras-chave:</strong> ${escapeHtml(data.keywords)}</div>

                        <div class="section-title">1. Introdução</div>
                        <div class="section-content">${escapeHtml(data.introduction)}</div>

                        <div class="section-title">2. Metodologia</div>
                        <div class="section-content">${escapeHtml(data.methodology)}</div>

                        <div class="section-title">3. Resultados</div>
                        <div class="section-content">${escapeHtml(data.results)}</div>

                        <div class="section-title">4. Discussão</div>
                        <div class="section-content">${escapeHtml(data.discussion)}</div>

                        <div class="section-title">5. Conclusão</div>
                        <div class="section-content">${escapeHtml(data.conclusion)}</div>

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
            filename: `artigo_${data.title.replace(/\s+/g, '_').substring(0, 30)}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
        };

        html2pdf().set(options).from(element).save();
        showMessage('✅ PDF gerado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro ao gerar PDF:', error);
        showMessage('❌ Erro ao gerar PDF. Tente novamente.', 'error');
    } finally {
        generatePDFBtn.disabled = false;
        generatePDFBtn.textContent = '📥 Baixar em PDF';
    }
}

// Gerar Word com todas as seções ABNT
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

        // === PÁGINA 1: CAPA ===
        for (let i = 0; i < 5; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.coverInstitution,
                alignment: AlignmentType.CENTER,
                spacing: { after: 300 }
            })
        );
        for (let i = 0; i < 3; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.coverTitle,
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
                spacing: { after: 500 }
            })
        );
        for (let i = 0; i < 3; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.coverAuthor,
                alignment: AlignmentType.CENTER,
                spacing: { after: 600 }
            })
        );
        for (let i = 0; i < 5; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: `${data.coverCity}\n${data.coverYear}`,
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                pageBreakBefore: true
            })
        );

        // === PÁGINA 2: CONTRACAPA ===
        paragraphs.push(new Paragraph({ text: '' }));
        for (let i = 0; i < 3; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.backcoverInstitution,
                alignment: AlignmentType.CENTER,
                spacing: { after: 300 }
            })
        );
        for (let i = 0; i < 2; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.backcoverTitle,
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 }
            })
        );
        paragraphs.push(
            new Paragraph({
                text: data.backcoverAuthor,
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 }
            })
        );
        for (let i = 0; i < 2; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.backcoverDescription,
                alignment: AlignmentType.CENTER,
                spacing: { after: 400 }
            })
        );
        for (let i = 0; i < 3; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: `${data.backcoverCity}\n${data.backcoverYear}`,
                alignment: AlignmentType.CENTER,
                spacing: { after: 0 },
                pageBreakBefore: true
            })
        );

        // === PÁGINA 3: BANCA EXAMINADORA ===
        paragraphs.push(new Paragraph({ text: '' }));
        paragraphs.push(
            new Paragraph({
                text: data.boardTitle,
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
                spacing: { after: 600 },
                pageBreakBefore: true
            })
        );
        for (let i = 0; i < 3; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: data.boardAuthor,
                alignment: AlignmentType.CENTER,
                spacing: { after: 200 }
            })
        );
        for (let i = 0; i < 4; i++) {
            paragraphs.push(new Paragraph({ text: '' }));
        }
        paragraphs.push(
            new Paragraph({
                text: '_________________________________',
                alignment: AlignmentType.CENTER,
                spacing: { after: 50 }
            }),
            new Paragraph({
                text: data.professor1,
                alignment: AlignmentType.CENTER,
                spacing: { after: 150 }
            }),
            new Paragraph({
                text: '_________________________________',
                alignment: AlignmentType.CENTER,
                spacing: { after: 50 }
            }),
            new Paragraph({
                text: data.professor2,
                alignment: AlignmentType.CENTER,
                spacing: { after: 150 }
            })
        );
        
        if (data.professor3) {
            paragraphs.push(
                new Paragraph({
                    text: '_________________________________',
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: data.professor3,
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 150 }
                })
            );
        }
        
        if (data.professor4) {
            paragraphs.push(
                new Paragraph({
                    text: '_________________________________',
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 50 }
                }),
                new Paragraph({
                    text: data.professor4,
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 0 }
                })
            );
        }

        // Agradecimentos
        if (data.acknowledgments) {
            paragraphs.push(
                new Paragraph({
                    text: '',
                    pageBreakBefore: true
                }),
                new Paragraph({
                    text: 'Agradecimentos',
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 200, after: 100 }
                }),
                new Paragraph({
                    text: data.acknowledgments,
                    alignment: AlignmentType.JUSTIFIED,
                    spacing: { after: 200 }
                })
            );
        }

        // Objetivos
        paragraphs.push(
            new Paragraph({
                text: '',
                pageBreakBefore: true
            }),
            new Paragraph({
                text: 'Objetivos',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.objectives,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            }),
            new Paragraph({
                text: 'Objetivos Gerais',
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 100, after: 100 }
            }),
            new Paragraph({
                text: data.generalObjectives,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 100 }
            }),
            new Paragraph({
                text: 'Objetivos Específicos',
                heading: HeadingLevel.HEADING_3,
                spacing: { before: 100, after: 100 }
            })
        );
        
        data.specificObjectives.split('\n').forEach(obj => {
            if (obj.trim()) {
                paragraphs.push(
                    new Paragraph({
                        text: `• ${obj.trim()}`,
                        alignment: AlignmentType.JUSTIFIED,
                        spacing: { after: 50 }
                    })
                );
            }
        });

        // Justificativa
        paragraphs.push(
            new Paragraph({
                text: '',
                pageBreakBefore: true
            }),
            new Paragraph({
                text: 'Justificativa',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.justification,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Revisão Bibliográfica
        paragraphs.push(
            new Paragraph({
                text: '',
                pageBreakBefore: true
            }),
            new Paragraph({
                text: 'Revisão Bibliográfica',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.bibliographicReview,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Conteúdo Principal
        paragraphs.push(
            new Paragraph({
                text: '',
                pageBreakBefore: true
            }),
            new Paragraph({
                text: data.title,
                heading: HeadingLevel.HEADING_1,
                alignment: AlignmentType.CENTER,
                spacing: { after: 200 }
            })
        );

        paragraphs.push(
            new Paragraph({
                text: `Autores: ${data.authors}`,
                spacing: { after: 100 }
            }),
            new Paragraph({
                text: `Afiliação: ${data.affiliation}`,
                spacing: { after: 300 }
            })
        );

        // Resumo
        paragraphs.push(
            new Paragraph({
                text: 'Resumo (Abstract)',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.abstract,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 100 }
            }),
            new Paragraph({
                text: `Palavras-chave: ${data.keywords}`,
                spacing: { after: 300 },
                italics: true
            })
        );

        // Introdução
        paragraphs.push(
            new Paragraph({
                text: '1. Introdução',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.introduction,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Metodologia
        paragraphs.push(
            new Paragraph({
                text: '2. Metodologia',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.methodology,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Resultados
        paragraphs.push(
            new Paragraph({
                text: '3. Resultados',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.results,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Discussão
        paragraphs.push(
            new Paragraph({
                text: '4. Discussão',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.discussion,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Conclusão
        paragraphs.push(
            new Paragraph({
                text: '5. Conclusão',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            }),
            new Paragraph({
                text: data.conclusion,
                alignment: AlignmentType.JUSTIFIED,
                spacing: { after: 200 }
            })
        );

        // Referências
        paragraphs.push(
            new Paragraph({
                text: 'Referências Bibliográficas',
                heading: HeadingLevel.HEADING_2,
                spacing: { before: 200, after: 100 }
            })
        );

        data.references.split('\n').forEach(ref => {
            if (ref.trim()) {
                paragraphs.push(
                    new Paragraph({
                        text: `• ${ref.trim()}`,
                        spacing: { after: 50 }
                    })
                );
            }
        });

        const doc = new Document({ sections: [{ children: paragraphs }] });

        Packer.toBlob(doc).then(blob => {
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `artigo_${data.title.replace(/\s+/g, '_').substring(0, 30)}.docx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            showMessage('✅ Documento Word gerado com sucesso!', 'success');
        });
    } catch (error) {
        console.error('Erro ao gerar Word:', error);
        showMessage('❌ Erro ao gerar Word. Tente novamente.', 'error');
    } finally {
        generateWordBtn.disabled = false;
        generateWordBtn.textContent = '📄 Baixar em Word';
    }
}

// Event listeners
generatePDFBtn.addEventListener('click', generatePDF);
generateWordBtn.addEventListener('click', generateWord);

// Remover classe de erro quando o usuário começa a escrever
form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
        if (field.value.trim()) {
            field.classList.remove('error');
        }
    });
});

// Adicionar estilos para campos com erro
const style = document.createElement('style');
style.textContent = `
    input[required].error,
    textarea[required].error {
        border-color: #e74c3c !important;
        background-color: #fadbd8 !important;
    }
`;
document.head.appendChild(style);
