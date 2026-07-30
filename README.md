# INTENSIHOME — Atenção Domiciliar (Site Oficial)

Site estático, responsivo, acessível e 100% editável da **INTENSIHOME — Atenção Domiciliar | Home Care no Rio de Janeiro, Minas Gerais e São Paulo**.

---

## 📋 Estrutura do Projeto

```
.
├── index.html            # Página única com todas as seções (código limpo, formatado e acessível)
├── assets/
│   ├── css/
│   │   └── index.css     # Tailwind CSS v4 compilado + estilos customizados
│   ├── js/
│   │   └── main.js       # Menu mobile acessível, ScrollSpy, reveal no scroll e contadores animados
│   └── images/           # Logos e fotos otimizadas para web
├── CLAUDE.md             # Guia completo para desenvolvimento e edições via Claude Code
└── README.md             # Documentação geral do projeto
```

---

## 🛠️ Como Visualizar e Editar Localmente

Este site é 100% estático (HTML, CSS e JS puros), sem necessidade de instalação de dependências ou comandos de build.

### Executar servidor local:
```bash
python3 -m http.server 8080
```
Em seguida, acesse `http://localhost:8080` no seu navegador.

---

## 📱 Recursos e Destaques

- **Navegação Suave e ScrollSpy**: Ao rolar a página, o cabeçalho ganha fundo escuro sólido e o item do menu correspondente à seção atual é destacado automaticamente (`text-sage`).
- **Acessibilidade (A11y)**: Menu mobile com suporte aos atributos `aria-expanded` e `aria-controls`, fechamento via tecla `Escape` e clique fora.
- **Métricas Animadas**: Contadores numéricos interativos (30+ anos, 50 cidades, 3 estados, 24h) com disparo por `IntersectionObserver`.
- **SEO Médico Avançado**: Schema.org JSON-LD (`MedicalOrganization` / `HomeHealthCare`) integrado com informações estratégicas da matriz em Três Rios – RJ.
- **Identidade Visual Elegante**: Paleta com `petrol` (`#0b1f1c`), `brand` (`#1f7060`), `sage` (`#a9c99a`) e `ember` (`#e8622c`), alinhada às fontes Poppins e DM Sans.

---

## 🚀 Como Colocar Online (Publicação)

Você pode publicar o site gratuitamente em minutos em qualquer um dos serviços abaixo:

1. **Vercel**: Conecte o repositório GitHub ou arraste a pasta. Selecione `Other / Static HTML`.
2. **Netlify**: Arraste a pasta do projeto para o painel do Netlify ou conecte via Git.
3. **GitHub Pages**: Vá nas Configurações do Repositório > Pages > Source: branch `main`, pasta `/ (root)`.
4. **Hospedagem Tradicional (Hostinger, cPanel, Apache, Nginx)**: Envie os arquivos `index.html`, `assets/` e imagens diretamente para a pasta `public_html` via FTP.

---

## 🤖 Trabalhando com o Claude Code

Este repositório inclui o arquivo **[CLAUDE.md](file:///d:/OneDrive/Desktop/CLAUDE01/PROJETOS/INTESIHOME%20%20SITE/CLAUDE.md)** configurado com todas as instruções técnicas, regras de estilo, variáveis de cor e boas práticas para que você possa solicitar alterações diretamente ao **Claude Code** a qualquer momento.
