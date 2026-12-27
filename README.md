# KUONA — Ótica premium (prévia)

Clone em prévia do modelo Vontélle Eyewear (https://www.vontelle.com/),
transformado em ótica premium moçambicana com marca nova: **KUONA**
(«ver», em changana). Nada publicado: sem domínio, sem SITIDY.

## Fiel ao modelo
- Armações vibrantes em cor, feitas para rostos diversos: ponte mais larga,
  hastes mais longas, lentes maiores (secção «Feito para rostos reais»).
- Best sellers com preço e «juntar ao saco», categorias Ópticos / Sol,
  lentes de prescrição (simples, progressivas, fotocromáticas),
  prova/exame e medidas lente/ponte/haste no detalhe de cada armação.
- Modelos negros reais em todas as fotos de pessoas; pouquíssimo texto.

## O que é único (nada genérico / base partilhada)
- **Hero único — «abertura de íris»:** imagem inteira a 100svh, 3 fotos que
  trocam de 3,4 em 3,4s reveladas por um círculo que abre como a lente de
  uma câmara/óculo, com anel de íris tracejado a girar devagar no canto.
- **Menu diferente — «espinha de lente»:** barra vertical verde à esquerda
  com os links escritos na vertical e o logo dentro de um anel âmbar (a
  lente); no telemóvel vira régua superior com o mesmo anel e saco redondo.
  Sem botões flutuantes.
- **Cards criativos próprios — «forma de lente»:** topo em arco de lente,
  fita diagonal âmbar/coral/verde a lembrar capulana, preço em selo circular
  rodado com picotado, e salto elástico com ligeira rotação ao passar/tocar.
  Categorias são três «lentes» altas encostadas, a do meio descaída.
- **Transições próprias:** revelação por íris (clip-path circular) nas
  imagens ao fazer scroll, faixa coral em movimento rápido, galeria mosaico
  com fotos ligeiramente inclinadas, folha de detalhe/saco/chat que sobe
  com mola. Paleta própria: verde-esmeralda profundo, âmbar, coral e creme;
  títulos serifados grandes (Fraunces/Georgia).

## Conteúdo
- 8 armações (Esmeralda, Noite, Âmbar, Rio, Baía, Savana, Ébano, Palma),
  5.400–9.900 MT, editáveis; lentes desde 2.500 MT; taxa de entrega 350 MT.
- Contactos placeholder editáveis: +258 84 000 0000, ola@kuona.co.mz,
  Av. Julius Nyerere, Moçambique. A cidade proibida nunca é escrita (grep limpo).
- Saco + encomenda com código, reserva de exame de vista, chat no site e
  pedidos por WhatsApp (mensagem montada automaticamente).

## Admin completo — `repo/admin.html`
Edita tudo: marca/logo, hero (textos e fotos), faixa, coleções, produtos
(nome, categoria, preço MT, stock, medidas, descrição, foto), secção de
encaixe, lentes e preços, galeria, citação, exame, taxa de entrega,
WhatsApp e contactos. Imagens sempre por ficheiro (nunca por link).
Listas de encomendas, reservas, clientes e chat com resposta da loja.
Guarda no aparelho (localStorage) até ligar a base de dados do comprador;
migração pronta em `repo/supabase/migrations/0001_kuona.sql`
(settings, products, orders, bookings, clients, chat_messages, balde
kuona-media). Pagamento online não ligado nesta prévia.

## Imagens — todas locais e verificadas
17 ficheiros em `repo/assets/` (modelos negros reais com óculos + coleções
de armações em cor, recortadas sem texto de marca). Verificação automática
a 390px: 26/26 imagens do site com `naturalWidth > 0`, imagem do modal de
detalhe carregada, 26/26 imagens do admin sem falhas. Nenhuma imagem partida.

## Provas a 390px (`provas/`)
- `prova-390-hero.png` — hero 100svh, imagem inteira, pouco texto.
- `prova-390-colecoes.png` — três lentes de coleção.
- `prova-390-loja.png` — cards em forma de lente com selo de preço.
- `prova-390-detalhe.png` — modal de detalhe com foto e medidas.
- `prova-390-admin.png` — admin.
Sem transbordo horizontal (scrollWidth = 390). Fluxo testado: juntar ao
saco → encomenda registada (1) e visível no admin. Único erro de consola na
prova offline: fonte do Google Fonts sem rede neste ambiente (cai para
Georgia/sistema sem partir nada).

## Ficheiros
- `repo/index.html` — site · `repo/admin.html` — admin · `repo/data.js` —
  conteúdo por omissão partilhado · `repo/assets/` — 17 imagens locais ·
  `repo/supabase/migrations/0001_kuona.sql` — base de dados do comprador.
