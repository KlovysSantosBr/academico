# 📁 Estrutura do Projeto - Gerador de Trabalhos Acadêmicos

## Organização Final dos Arquivos

```
proj-5/
│
├── index.html                    # Landing Page Principal
│   ├── css/styles-landing.css    # Link para CSS da landing
│   └── Links para pages/artigo.html, pages/monografia.html, etc.
│
├── 📁 pages/
│   ├── artigo.html              # Formulário Artigos Científicos
│   │   ├── Link: ../css/styles.css
│   │   ├── Link: ../js/script.js
│   │   └── Btn: ../index.html (← Voltar)
│   │
│   ├── monografia.html          # Formulário Monografias
│   │   ├── Link: ../css/styles.css
│   │   ├── Link: ../js/script-monografia.js
│   │   └── Btn: ../index.html (← Voltar)
│   │
│   ├── pre-projeto.html         # Formulário Pré-projetos
│   │   ├── Link: ../css/styles.css
│   │   ├── Link: ../js/script-pre-projeto.js
│   │   └── Btn: ../index.html (← Voltar)
│   │
│   ├── dissertacao.html         # Formulário Dissertações
│   │   ├── Link: ../css/styles.css
│   │   ├── Link: ../js/script-dissertacao.js
│   │   └── Btn: ../index.html (← Voltar)
│   │
│   └── tese.html                # Formulário Teses
│       ├── Link: ../css/styles.css
│       ├── Link: ../js/script-tese.js
│       └── Btn: ../index.html (← Voltar)
│
├── 📁 js/
│   ├── script.js                # Handler para Artigos
│   ├── script-monografia.js     # Handler para Monografias
│   ├── script-pre-projeto.js    # Handler para Pré-projetos
│   ├── script-dissertacao.js    # Handler para Dissertações
│   └── script-tese.js           # Handler para Teses
│
├── 📁 css/
│   ├── styles.css               # CSS para Formulários
│   └── styles-landing.css       # CSS para Landing Page
│
└── 📁 docs/
    ├── README.md                # Documentação Principal
    ├── SETUP.md                 # Guia de Instalação
    └── COMPLETION.md            # Resumo de Conclusão
```

## Estrutura de Links

### Da Landing Page (index.html)
```
index.html
├── css/styles-landing.css
├── pages/artigo.html
├── pages/monografia.html
├── pages/pre-projeto.html
├── pages/dissertacao.html
└── pages/tese.html
```

### De Cada Página de Formulário
```
pages/*.html
├── ../index.html              (← Voltar - Navbar)
├── ../css/styles.css
├── ../js/script*.js
├── CDN: html2pdf.js
└── CDN: docx.js
```

## Convenções de Caminho

### Caminhos Relativos Usados:

**De index.html (raiz):**
- `css/styles-landing.css` → CSS da landing
- `pages/artigo.html` → Página de artigo
- `pages/monografia.html` → Página de monografia
- etc.

**De pages/*.html (subpasta):**
- `../index.html` → Voltar para landing
- `../css/styles.css` → CSS compartilhado
- `../js/script.js` → JavaScript específico
- etc.

## Benefícios da Organização

✅ **Separação de Responsabilidades**
- HTML separado de CSS e JavaScript
- Páginas agrupadas em pasta dedicada
- Documentação centralizada em docs/

✅ **Facilita Manutenção**
- Estilo compartilhado (css/)
- Scripts reutilizáveis (js/)
- Fácil localização de qualquer tipo de arquivo

✅ **Escalabilidade**
- Adição de novos tipos de documentos é simples
- Código organizado para crescimento futuro
- Estrutura pronta para deploy web

✅ **Performance**
- Cache eficiente (CSS e JS reutilizados)
- Carregamento ótimizado
- Estrutura HTTPServer-friendly

## Como Adicionar Novo Tipo de Documento

1. **Criar novo arquivo HTML:**
   ```
   pages/novo-tipo.html
   ```
   
2. **Links necessários:**
   ```html
   <link rel="stylesheet" href="../css/styles.css">
   <a href="../index.html" class="back-btn">← Voltar</a>
   <script src="../js/script-novo-tipo.js"></script>
   ```

3. **Criar script correspondente:**
   ```
   js/script-novo-tipo.js
   ```

4. **Adicionar link no index.html:**
   ```html
   <a href="pages/novo-tipo.html" class="card">...</a>
   ```

5. **Pronto!** O novo documento está integrado.

## Testando a Estrutura

### URLs Funcionar Corretamente:
- ✅ `index.html` abre sem erro
- ✅ Clicando em cards leva para `pages/*.html`
- ✅ Botão "← Voltar" volta para `index.html`
- ✅ CSS carrega corretamente
- ✅ Scripts executam sem erro
- ✅ Formulários geram PDF/Word

### Verificar Links:
```powershell
# Navegar até a pasta e verificar
Get-ChildItem -Recurse -Include "*.html" | 
  Select-String "href=|src=" | 
  Select-Object -Unique
```

## Deploy Web

Para publicar online:

1. Upload de toda pasta `proj-5/` para servidor
2. Configurar `index.html` como arquivo padrão
3. Usar HTTPS para segurança
4. Estrutura está pronta para Apache, Nginx, etc.

**Exemplo (Apache):**
```apache
DocumentRoot /var/www/proj-5
DirectoryIndex index.html
```

**Exemplo (Node.js + Express):**
```javascript
app.use(express.static('proj-5'));
app.get('/', (req, res) => {
    res.sendFile('index.html');
});
```

---

**Estrutura criada em**: 2026-04-01  
**Versão**: 2.0 (Reorganizada)  
**Status**: ✅ Otimizada e Pronta

