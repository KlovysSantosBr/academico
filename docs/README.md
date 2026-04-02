# Gerador de Trabalhos Acadêmicos ABNT

Um sistema web completo para gerar e editar trabalhos acadêmicos conforme as normas ABNT, com suporte para múltiplos tipos de documentos e exportação em PDF e Word.

## 🎯 Características Principais

- **5 Tipos de Documentos**: Artigos Científicos, Monografias, Pré-projetos, Dissertações de Mestrado e Teses de Doutorado
- **Exportação Dupla**: Baixe seus trabalhos em PDF ou Word (.docx)
- **Conforme ABNT**: Todos os documentos seguem as normas ABNT para trabalhos acadêmicos brasileiros
- **Interface Intuitiva**: Formulários pré-estruturados com todos os campos necessários
- **100% Local**: Seus dados são processados apenas no navegador (sem envio a servidores)
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Sem Dependências Back-end**: Utiliza apenas HTML5, CSS3 e JavaScript vanilla

## 📁 Estrutura de Arquivos

```
proj-5/
├── index.html                 # Landing page principal
├── artigo.html               # Formulário para artigos científicos
├── monografia.html           # Formulário para monografias
├── pre-projeto.html          # Formulário para pré-projetos
├── dissertacao.html          # Formulário para dissertações (mestrado)
├── tese.html                 # Formulário para teses (doutorado)
├── styles.css                # Estilos para formulários
├── styles-landing.css        # Estilos para landing page
├── script.js                 # Handler para artigos
├── script-monografia.js      # Handler para monografias
├── script-pre-projeto.js     # Handler para pré-projetos
├── script-dissertacao.js     # Handler para dissertações
├── script-tese.js            # Handler para teses
└── README.md                 # Este arquivo
```

## 🚀 Como Usar

### 1. Acesse a Landing Page
Abra `index.html` no seu navegador para ver a página inicial com os 5 tipos de documentos disponíveis.

### 2. Selecione o Tipo de Documento
Clique no card do tipo de trabalho que deseja criar:
- **Artigo Científico**: Para trabalhos de conclusão em disciplinas
- **Monografia**: Para trabalhos de conclusão de graduação
- **Pré-projeto**: Para propostas de pesquisa
- **Dissertação**: Para trabalhos de mestrado
- **Tese**: Para trabalhos de doutorado

### 3. Preencha o Formulário
Complete todos os campos marcados como obrigatórios (*). Os campos opcionais podem ser deixados em branco.

### 4. Exporte o Documento
Clique em:
- **"Baixar em PDF"** para gerar um arquivo PDF
- **"Baixar em Word"** para gerar um arquivo Word (.docx)

## 📋 Campos por Tipo de Documento

### Artigo Científico (15 seções)
1. Capa
2. Contracapa
3. Banca Examinadora
4. Agradecimentos
5. Resumo e Palavras-chave
6. Revisão Bibliográfica
7. Introdução
8. Objetivos (Geral e Específicos)
9. Justificativa
10. Metodologia
11. Resultados
12. Discussão
13. Conclusão
14. Referências

### Monografia (13 seções)
1. Capa
2. Contracapa
3. Banca Examinadora
4. Agradecimentos
5. **Dedicatória** (exclusivo monografia)
6. Resumo e Palavras-chave
7. Revisão Bibliográfica
8. Introdução
9. Objetivos (Geral e Específicos)
10. Justificativa
11. **Desenvolvimento** (exclusivo monografia)
12. Conclusão
13. Referências

### Pré-projeto (8 seções)
1. Informações Básicas (Instituição, Título, Autor, Orientador, Cidade, Ano)
2. Resumo e Palavras-chave
3. Introdução
4. Objetivos (Geral e Específicos)
5. Justificativa
6. Revisão Bibliográfica
7. Metodologia Proposta (incluindo Recursos)
8. Cronograma Preliminar
9. Referências

### Dissertação (15 seções)
Campus completo com:
- Capa, Contracapa, Banca com até 4 professores
- Agradecimentos (opcional)
- Resumo, Revisão Bibliográfica, Introdução
- Objetivos, Metodologia, Resultados, Discussão
- Conclusão, Referências

### Tese (17 seções)
Estrutura expandida incluindo:
- Até 5 professores na banca
- **Contribuições Originais** (exclusivo tese)
- Todas as seções da Dissertação
- Estrutura mais completa para pesquisa de nível doutoral

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica dos documentos
- **CSS3**: Estilos responsivos e modernos
- **JavaScript Vanilla**: Lógica de formulários e exportação
- **html2pdf.js**: Geração de PDFs a partir de HTML
- **docx**: Biblioteca para geração de documentos Word

## 📦 Bibliotecas Externas (via CDN)

```html
<!-- PDF Generation -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>

<!-- Word Document Generation -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/docx/8.5.0/docx.min.js"></script>
```

## 🎨 Personalização

### Modificar Cores
Edite o arquivo `styles-landing.css` para alterar:
- Cores do gradiente: `--gradient-start`, `--gradient-end`
- Cores dos botões: `--primary-color`, `--secondary-color`

### Modificar Campos
Para adicionar/remover campos de um documento:
1. Edite o arquivo HTML correspondente (ex: `monografia.html`)
2. Adicione/remova os campos `<input>` ou `<textarea>`
3. Atualize o script JavaScript correspondente com os novos IDs de campo

### Modificar Formatação
Os arquivos PDF e Word têm suas formatações definidas nos scripts JavaScript. Procure pelas seções de estilo CSS nos templates HTML para ajustar margens, fontes, etc.

## ✅ Validação

Todos os formulários validam os campos obrigatórios antes de exportar. Se algum campo obrigatório estiver vazio:
1. Uma mensagem de erro aparecerá
2. Os campos vazios serão destacados em vermelho
3. O documento não será gerado até que todos os campos sejam preenchidos

## 🔒 Segurança e Privacidade

- **Sem servidor**: Todo processamento ocorre localmente no navegador
- **Sem dados armazenados**: Os conteúdos nunca são salvos em servidor
- **Sem rastreamento**: Nenhuma informação é enviada para terceiros
- **HTTPS recomendado**: Se publicar online, use HTTPS

## 📱 Compatibilidade

- ✅ Chrome/Chromium (versão 60+)
- ✅ Firefox (versão 55+)
- ✅ Safari (versão 11+)
- ✅ Edge (versão 79+)
- ✅ Opera (versão 47+)
- ✅ Navegadores mobile modernos

## 🐛 Solução de Problemas

### PDF não gera
- Verifique se todos os campos obrigatórios foram preenchidos
- Tente usar um navegador diferente
- Limpe o cache do navegador

### Word não abre
- Verifique se o Microsoft Word ou LibreOffice estão instalados
- Tente baixar novamente o arquivo
- Use um leitor de documentos online se necessário

### Caracteres especiais aparecem errado
- Verifique que o arquivo HTML está em UTF-8
- Teste com caracteres simples primeiro

### Formulário muito lento
- Isso pode ocorrer em navegadores antigos
- Atualize seu navegador para a versão mais recente

## 📝 Exemplo de Uso

1. Abra `index.html`
2. Clique em "Dissertação (Mestrado)"
3. Preencha os campos (use Tab para navegar rapidinho)
4. Clique "Baixar em PDF" ou "Baixar em Word"
5. Arquivo será salvo com nome automático em sua pasta de Downloads

## 🤝 Contribuições

Melhorias são bem-vindas! Algumas ideias:
- Adicionar mais tipos de documentos
- Melhorar validação de campos
- Adicionar templates de formatação
- Suporte para múltiplos idiomas
- Melhorar interface mobile

## 📄 Licença

Este projeto é fornecido como está, sem garantias. Sinta-se livre para usar, modificar e distribuir.

## 👨‍💻 Autor

Desenvolvido para facilitar a criação de trabalhos acadêmicos conforme as normas ABNT.

---

**Última atualização**: 2026
**Versão**: 2.0 (Multi-documento com landing page)

- Navegador moderno (Chrome, Firefox, Edge, Safari)
- Conexão com internet (para carregar as bibliotecas CDN)
- Nenhuma instalação de software necessária

## 📚 Bibliotecas Utilizadas

- **html2pdf.js**: Conversão de HTML para PDF
- **docx**: Geração de documentos Word
- JavaScript vanilla (sem dependências de frameworks)

## 🎨 Personalização

### Modificar Cores

Edite o arquivo `styles.css` e altere as variáveis CSS no topo:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --success-color: #27ae60;
    /* ... */
}
```

### Adicionar Novas Seções

1. Abra `index.html`
2. Adicione uma nova `<section class="form-section">` antes da seção de botões
3. Adicione um novo `<div class="form-group">` com um input/textarea com um `id` único
4. Abra `script.js` e adicione o campo no objeto `getFormData()`
5. Adicione a seção no HTML gerado em `generatePDF()` e `generateWord()`

## 📱 Responsividade

O aplicativo é totalmente responsivo e funciona bem em:
- Desktops e laptops
- Tablets
- Smartphones

## 🔒 Segurança

- Todos os dados são processados localmente no seu navegador
- Nenhuma informação é enviada para servidores externos
- Os dados são escapados para prevenir injeção de código

## 🐛 Dicas de Uso

- Use o botão "🔄 Limpar Formulário" para recomeçar
- Salve seus textos em um editor de texto antes, para não perdê-los se o navegador fechar
- Na seção de Referências, adicione uma referência por linha
- Certifique-se de ter conexão com internet na primeira vez (para carregar as bibliotecas)

## ⚠️ Limitações

- Os arquivos gerados têm formatação básica. Para edições avançadas, abra o arquivo em Word/Google Docs
- Tabelas e imagens não são suportadas. Adicione-as após gerar o documento
- Em navegadores antigos, pode haver problemas de compatibilidade

## 🔄 Atualizações Futuras

- [ ] Suporte para upload de imagens
- [ ] Suporte para tabelas
- [ ] Temas de cores personalizáveis
- [ ] Modelos de diferentes tipos de artigos
- [ ] Autosave local

## 📝 Licença

Este projeto é de código aberto e pode ser usado livremente.

## 📞 Suporte

Para relatar bugs ou sugerir melhorias, edite os arquivos conforme necessário ou crie um novo issue.

---

**Versão 1.0** - Criado em 2026
