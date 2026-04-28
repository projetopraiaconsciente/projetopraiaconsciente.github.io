# 🌊 Praia Consciente
### Guia Digital e Ação Educativa para Preservação da Praia de Casa Caiada

**Projeto de Extensão Acadêmica**  
UNINASSAU – Polo Olinda/PE  
Curso: Análise e Desenvolvimento de Sistemas  
Discente: Vitor Beltrão de Castro Matias – Matrícula: 01028084  
Orientadora: Tereza Carla Souza Pereira  
Versão: 1.0 | Abril 2026  

---

## 📁 Estrutura de Arquivos

```
praia-consciente/
├── index.html       ← Página principal (todo o conteúdo)
├── style.css        ← Estilos (design responsivo, WCAG 2.1)
├── script.js        ← JavaScript: quiz, nav mobile, animações
└── README.md        ← Este arquivo
```

> **Observação:** O projeto é intencionalmente simples e sem dependências externas
> (exceto as fontes do Google Fonts, que carregam de forma assíncrona).
> Funciona diretamente no navegador – basta abrir o `index.html`.

---

## 🚀 Deploy no GitHub Pages (passo a passo)

### Pré-requisitos
- Conta gratuita no [GitHub](https://github.com)
- Git instalado no computador (ou use a interface web do GitHub)

---

### Passo 1 – Crie o repositório

1. Acesse [github.com](https://github.com) e faça login
2. Clique em **"New repository"** (botão verde)
3. Dê o nome: `praia-consciente`
4. Marque como **Public** (obrigatório para GitHub Pages gratuito)
5. Clique em **"Create repository"**

---

### Passo 2 – Envie os arquivos

**Opção A – Via interface web (mais fácil):**
1. No repositório criado, clique em **"uploading an existing file"**
2. Arraste os arquivos: `index.html`, `style.css`, `script.js`
3. Adicione uma mensagem de commit: `"Versão inicial do Praia Consciente"`
4. Clique em **"Commit changes"**

**Opção B – Via terminal (Git):**
```bash
# Na pasta do projeto
git init
git add .
git commit -m "Versão inicial do Praia Consciente"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/praia-consciente.git
git push -u origin main
```

---

### Passo 3 – Ative o GitHub Pages

1. No repositório, clique em **"Settings"** (aba superior)
2. No menu lateral esquerdo, clique em **"Pages"**
3. Em "Source", selecione **"Deploy from a branch"**
4. Em "Branch", selecione **"main"** e pasta **"/ (root)"**
5. Clique em **"Save"**
6. Aguarde 1-3 minutos

---

### Passo 4 – Acesse seu site

O site estará disponível em:
```
https://SEU_USUARIO.github.io/praia-consciente/
```

> Substitua `SEU_USUARIO` pelo seu nome de usuário no GitHub.

---

### Passo 5 – Gere o QR Code

1. Acesse [qr.io](https://qr.io) ou [qrcode-monkey.com](https://www.qrcode-monkey.com/pt)
2. Cole a URL do seu GitHub Pages
3. Personalize com as cores do projeto (azul/verde)
4. Baixe em formato PNG ou SVG
5. Imprima na placa/cartaz para usar na ação presencial

---

## 📋 Conteúdo do Google Forms (Formulário de Feedback)

Crie um formulário em [forms.google.com](https://forms.google.com) com as perguntas abaixo.
Depois, substitua o link `https://forms.google.com` no arquivo `index.html` pela URL real.

### Perguntas sugeridas para o formulário:

**Seção 1 – Identificação (opcional)**
- Qual sua faixa etária?
  - Menos de 18 anos / 18-30 anos / 31-45 anos / 46-60 anos / Mais de 60 anos
- Você é morador de Olinda?
  - Sim / Não, sou de outra cidade / Sou turista

**Seção 2 – Sobre o guia digital**
- Como você avalia o site "Praia Consciente"? (Escala 1-5 estrelas)
- O conteúdo foi fácil de entender? (Sim / Mais ou menos / Não)
- O site funcionou bem no seu celular? (Sim / Não / Não testei)
- Qual parte você achou mais interessante?
  - Informações sobre impacto do lixo / Dicas práticas / Mapa de lixeiras / Quiz educativo

**Seção 3 – Sobre a ação presencial**
- Como você ficou sabendo do projeto?
  - Abordagem na praia / QR Code / Indicação de amigo/a / Redes sociais
- O estudante foi claro e respeitoso na abordagem? (Sim / Não)
- Você aprendeu algo novo hoje? (Sim / Não / Já sabia tudo)

**Seção 4 – Engajamento**
- Você se compromete a descartar o lixo corretamente na praia? (Sim / Já faço isso / Vou tentar)
- Você compartilharia este site com amigos? (Sim / Talvez / Não)
- Sugestões ou comentários: [Campo de texto livre]

---

## ✅ Checklist de Entrega Acadêmica

- [ ] Repositório criado no GitHub com licença MIT
- [ ] Site publicado no GitHub Pages
- [ ] URL do site funcionando no celular
- [ ] QR Code gerado e impresso
- [ ] Link do Google Forms inserido no site
- [ ] Ação presencial realizada (Sábado pela manhã, Praia de Casa Caiada)
- [ ] Lista de participantes preenchida (mínimo 30 pessoas)
- [ ] Feedback coletado via Google Forms
- [ ] Métricas registradas (acessos GitHub Pages analytics, número de abordagens)
- [ ] Relatório extensionista redigido (conforme Art. 15 da Resolução 7/2018)

---

## 🔮 Sugestões de Melhorias Futuras

### Fase 2 (curto prazo)
- **Mapa interativo real** com Google Maps Embed API (gratuito) mostrando lixeiras geolocalizadas
- **Galeria de fotos** da ação presencial (após a execução)
- **Contador de visitantes** com badge do GitHub Pages

### Fase 3 (médio prazo)
- **Versão offline** (PWA – Progressive Web App) para usar sem internet na praia
- **Mais idiomas** (Inglês e Espanhol para turistas estrangeiros)
- **Seção de eventos** para divulgar mutirões de limpeza
- **Botão de compartilhamento** nativo (Web Share API)

### Fase 4 (longo prazo)
- **Expansão para outras praias** de Olinda e Pernambuco
- **Parceria com a Prefeitura** para mapa oficial de pontos de coleta
- **Aplicativo mobile** (React Native ou Flutter)
- **Dashboard de impacto** com dados coletados ao longo do tempo

---

## 📚 Referências

- BRASIL. **Lei nº 12.305/2010** – Política Nacional de Resíduos Sólidos
- BRASIL. **Resolução CNE/CES nº 7/2018** – Diretrizes para Extensão na Educação Superior
- W3C. **WCAG 2.1** – Web Content Accessibility Guidelines
- OLINDA. Plano de Gestão Integrada da Orla de Olinda, 2015

---

## 📄 Licença

Este projeto está sob a **Licença MIT** – uso, cópia e adaptação livres com atribuição de autoria.

```
MIT License – Vitor Beltrão de Castro Matias, 2026
UNINASSAU – Análise e Desenvolvimento de Sistemas, Olinda-PE
```

---

*Feito com 💚 para a comunidade de Casa Caiada, Olinda-PE*
