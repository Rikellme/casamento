# 💍 Histórico de Versões & Documentação do Projeto
**Site Oficial do Casamento | Data: 24/10/2027**

Este arquivo serve como **registro oficial de todas as funcionalidades, estilos e versões** implementadas até o momento. Caso queira solicitar alterações e posteriormente desejar **retornar para uma versão anterior**, este documento garante que possamos fazer a reversão com 100% de precisão.

---

## 📌 Versão Atual Estável: `v3.4` (03/10/2026)

### Summary da Versão Atual:
- **Espaço Reservado na História**: A foto da seção "Rumo ao Altar" foi substituída por um espaço elegante escrito "Em Construção".
- **Destaque Premium na Cota Livre**: O cartão de presente "Cota Livre" agora ganha destaque absoluto, ocupando a largura total em uma linha exclusiva, com fundo gradiente premium, borda dourada, laço "Especial" e ícone em contraste.
- **Envelope de Convite**: A estrutura e dimensões clássicas e originais do envelope inicial foram restauradas e mantidas.

---

## 📜 Histórico Detalhado de Alterações (Changelog)

### 🌟 Versão `v3.4` - Destaques e Refinamentos (VERSÃO ATUAL)
- Substituída a foto em "Rumo ao Altar" (Nossa História) por um placeholder estilizado em css (fundo marfim, texto dourado e borda tracejada) com o texto "Em Construção".
- Atualizada a lógica de renderização (`renderGifts()` no `script.js`) para adicionar dinamicamente a classe `.gift-cota-livre` ao primeiro presente (Cota Livre).
- Criado estilo css altamente destacado para `.gift-cota-livre` contendo `grid-column: 1 / -1`, `background: linear-gradient()`, selo `::after` rotacionado ("Especial") e efeitos de sombra e ampliação no hover.
- O envelope de abertura (`.envelope`) teve testes de redimensionamento fluido (`vw`/`dvh`) e posteriormente foi 100% revertido para o seu formato de tamanho fixo original, mantendo a delicadeza de um convite clássico.

### 🔹 Versão `v3.3` - Animação de Deslize em Quadros
- Criada a função `smoothScrollToTarget(targetPosition, 800)` usando o loop `requestAnimationFrame` e fórmula matemática de easing em `script.js`.
- Animação de deslizamento elegante ao clicar no menu, hero, logo ou rodapé.
- Offset inteligente da barra fixa preservado.

### 🔹 Versão `v3.2` - Navegação com Rolagem Suave
- Implementada a rolagem fluida em `window.scrollTo({ behavior: 'smooth' })` para todos os links âncora em `script.js`.
- Adicionado `scroll-margin-top: 80px` e `scroll-padding-top: 80px` no `css/styles.css`.
- Fechamento suave automático do menu mobile ao selecionar uma seção.

### 🔹 Versão `v3.1` - Paleta Marrom Claro Avelã Sofisticado
- Atualizado o sistema de design em `css/styles.css` (`:root`) com tons mais claros, quentes e elegantes.
- Reestilizados os fundos do Envelope 3D, Hero Section e cartões para harmonizar com a luz da nova paleta.
- Mantido o contraste com os acentos em Dourado Celebração (`#C5A059`).

### 🔹 Versão `v3.0` - Fechamento no Backdrop & Tecla ESC
- Implementada a função `initModalCloseHandlers()` no arquivo `script.js`.
- O clique na camada externa escura detecta `e.target === backdrop` e encerra a exibição suavemente.
- Adicionado escutador global da tecla `Escape`.

### 🔹 Versão `v2.9` - Barra de Rolagem Customizada & Tema Nobre
- Adicionados estilos de `::-webkit-scrollbar` e `scrollbar-color` no `css/styles.css`.
- A barra dos modais (`.modal-box`) foi configurada com 6px de largura, margens suaves e gradiente de alta definição (`linear-gradient(180deg, var(--color-gold-main), var(--color-brown-main))`).
- A barra de rolagem principal da página também foi padronizada na paleta terrosa.

### 🔹 Versão `v2.8` - Cota Livre Flexível
- Atualizado `price: null` no item Cota Livre em `giftsData`.
- Ajustado `renderGifts()` para exibir "Valor Livre" nos cards sem preço fixo.
- `openGiftModal(giftId)` detecta itens livres e gera o Payload BR Code sem valor obrigatório, liberando a digitação no banco.

### 🔹 Versão `v2.7` - Valoração Dinâmica do Pix por Mimo
- Implementada a função `generatePixPayload(chave, valor)` com cálculo dinâmico do campo EMV `54` (Amount) e recálculo do checksum `CRC16-CCITT`.
- `openGiftModal(giftId)` injeta dinamicamente o valor exato do item selecionado na imagem do QR Code e na chave de "Pix Copia e Cola".
- Mensagem toast atualizada para informar a cópia do código Pix Copia e Cola com o valor preenchido.

### 🔹 Versão `v2.6` - Chave Pix por Telefone & QR Code EMV Oficial
- Atualizada a chave Pix exibida para **`+55 (11) 97649-1656`**.
- O valor de cópia com 1 clique foi formatado no padrão internacional **`+5511976491656`**.
- Gerado o código estático BR Code oficial Pix do BCB (`00020126360014br.gov.bcb.pix0114+55119764916565204000053039865802BR5906NOIVOS6006BRASIL62070503***6304C98A`) integrado ao QR Code.

### 🔹 Versão `v2.5` - QR Code Ativo & Rodapé do Modal Simplificado
- Adicionada imagem gerada de **QR Code funcional** com pixels em marrom nobre e fundo pergaminho.
- Removido o container `gift-modal-footer` com os botões "Fechar" e "Já Realizei a Transferência".
- O fechamento do modal é feito no botão "X" intuitivo no canto superior direito.

### 🔹 Versão `v2.4.1` - Correção no Abertura do Modal de Presentes
- Removida a linha `document.getElementById('gift-guest-note').value = ''` em `openGiftModal()` no arquivo `script.js`.
- O modal de presentes agora abre perfeitamente com 1 clique ao pressionar "Presentear".
- Ajustada a função `confirmGiftContribution()` no JavaScript para fluxo direto.

### 🔹 Versão `v2.3` - Redesign Discreto & Elegante do Pix
- Substituído o campo `<input>` de texto por um **Card Interativo de Chave Pix (`.pix-key-box`)**.
- Toda a área da chave é clicável e exibe feedback de cópia instantânea com mensagem toast.
- Redesenhou-se o modal de mimos com visual de alta joalheria, ícones elegantes e metadados organizados.

### 🔹 Versão `v2.2` - Remoção do RSVP & Mural de Recados
- Removida a seção inteira de **Confirmar Presença (RSVP)** e seus formulários.
- Removida a seção inteira do **Mural de Recados (Guestbook)**.
- Limpos os botões do menu superior (`nav-menu`), hero section e rodapé (`site-footer`).

### 🔹 Versão `v2.1` - Card Único Cerimônia & Recepção (11:00h)
- Unificados os 3 cards da seção de eventos em **1 único Card Destaque (Cerimônia & Recepção)**.
- Atualizado o horário da cerimônia para **11:00h (Pontualmente)** e mantida a integração com o mapa.
- Ajustado o layout e grid responsivo do card único para uma apresentação limpa, equilibrada e elegante.
- Atualizado o contador regressivo JS para sincronizar com o horário de 11:00h do evento.

### 🔹 Versão `v2.0` - Layout Ultra Moderno & Foto Oficial do Local
- Conectada a imagem oficial **`img/local-casamento.jpeg`** na seção do local do evento.
- Adicionado banner de fundo em **Parallax** na seção de *Cerimônia & Recepção*.
- Criado o card de destaque **"O Nosso Refúgio de Amor - Espaço Terra & Ouro Elegance"** com foto e tags de características do local.
- Atualizados os cards de Cerimônia, Festa e Traje para o estilo **Glassmorphism Premium** com transparência e desfoque de vidro fosco.

### 🔹 Versão `v1.4` - Solo de Piano Instrumental Acústico
- Substituída a melodia sintetizada robótica por uma gravação de estúdio real em MP3 de **Solo de Piano Acústico Instrumental** puro.
- Mantido o suporte inteligente para ler o arquivo local `musica.mp3` caso o usuário adicione sua própria música na pasta do projeto.

### 🔹 Versão `v1.3` - Contraste do Menu & Paleta Aconchegante (Sem Branco Ofuscante)
- **Menu do Topo**: Ajustada a cor dos links e da data no topo da página para Marfim/Dourado (`#E5CA93`), eliminando a camuflagem sobre o fundo escuro do hero.
- **Troca da Paleta de Cores (Conforto Visual)**:
  - Substituído todos os fundos brancos (`#FFFFFF` / `#FAF7F2`) por **Areia Quente (`#EAE0D5`)** e **Cashmere Amendoado (`#F4ECE1`)**.
  - Ajustados os campos de texto (input/textarea) para tom nude/avelã suave (`#E5DACD`).

### 🔹 Versão `v1.2` - Ajuste de Tempo do Envelope & Botão Direto
- Ampliado o tempo de exibição do cartão do envelope para **4,5 segundos** para leitura confortável.
- Criado o botão dourado **"Entrar no Site ✨ →"** dentro do cartão para permitir ao convidado entrar imediatamente se preferir.

### 🔹 Versão `v1.1` - Envelope de Convite 3D Interativo
- Adicionado a tela inicial em formato de **Envelope de Luxo Fechado** com Selo de Cera Dourado (`img/logo.jpeg`).
- Ao clicar no selo ou no envelope, aciona a animação 3D:
  1. A lapela superior desdobra para cima (`rotateX(180deg)`).
  2. O cartão interno de convite desliza suavemente para fora do bolso do envelope.
  3. O overlay desaparece com efeito fade-out revelando a página principal.

### 🔹 Versão `v1.0` - Lançamento da Estrutura Base
- Criação do layout responsivo completo com a paleta em Marrom Nobre e Dourado Celebração.
- **Hero Section**: Nomes dos noivos, data oficial (**24/10/2027 às 17h00**), logotipo do casal e **Contador Regressivo em Tempo Real**.
- **Animação de Fundo**: Chuva delicada de pétalas em Canvas.
- **Nossa História**: Linha do tempo interativa com os capítulos do amor e fotos do casal (`img/image1.jpeg` até `img/image4.jpeg`).
- **Cerimônia & Festa**: Cards informativos com dress code (Passeio Completo em tons terrosos) e modal integrado com Google Maps.
- **Galeria de Fotos**: Grid interativo usando todas as imagens (`img/image1.jpeg` até `img/image8.jpeg`) com modal **Lightbox** em tela cheia.
- **Lista de Presentes**: Cotas virtuais de lua de mel com filtro por categoria e **Modal Pix** com botão "Copiar Chave Pix em 1 Clique".
- **RSVP (Confirmar Presença)**: Formulário interativo com escolha de presença, acompanhantes e restrições alimentares com salvamento em `localStorage`.
- **Mural de Recados (Guestbook)**: Mensagens dos convidados enviadas e salvas no navegador ao vivo.

---

## 📁 Estrutura Atual de Arquivos do Projeto

```
C:\Users\rikel\Desktop\casamento\
├── index.html               # Estrutura principal do site e modal do envelope
├── css/
│   └── styles.css           # Sistema de design terroso, animações 3D e responsividade
├── js/
│   └── script.js            # Lógica do envelope, contador, lightbox, Pix, RSVP, recados e áudio
├── server.js                # Servidor local Node.js na porta 3000
├── package.json             # Configuração do projeto e scripts npm
├── HISTORICO_E_VERSOES.md   # Registro de controle de versões (este arquivo)
└── img/                     # Fotos do casal e local
    ├── logo.jpeg
    ├── local-casamento.jpeg # Foto oficial do local do casamento
    ├── image1.jpeg
    ├── image2.jpeg
    ├── image3.jpeg
    ├── image4.jpeg
    ├── image5.jpeg
    ├── image6.jpeg
    ├── image7.jpeg
    └── image8.jpeg
```

---

## 🎨 Paleta de Cores em Uso (`v2.0`)

- **Marrom Principal / Cacau**: `#2C1A14` / `#4A2E20`
- **Dourado Celebração**: `#C5A059` / `#E5CA93`
- **Fundo Principal do Site**: `#EAE0D5` (Areia Quente / Pergaminho Suave)
- **Fundo dos Cards**: `#F4ECE1` (Cashmere Amendoado Suave com Glassmorphism)
- **Fundo dos Inputs**: `#E5DACD` / `#EFE7DD`
- **Texto Principal**: `#2C1A14` (Espresso)

---

## 🔄 Como Solicitar Reversão para Esta Versão (`v2.0`)
Caso você solicite novas alterações no site e queira **voltar exatamente para este ponto**, basta dizer:

> *"Quero retornar para a Versão v2.0 registrada no HISTORICO_E_VERSOES.md"*

---
*Documento gerado e mantido por Antigravity AI.*
