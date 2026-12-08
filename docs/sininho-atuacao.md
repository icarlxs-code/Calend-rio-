# Sininho: direção de arte e atuação

A referência é o sino laranja com guarda-chuva violeta aprovado em 8/12. No app,
não é uma imagem ou GIF. O torso e a argola vêm de um campo de distância traçado
da referência. O WebGL desenha a forma, sombras, olhos, boca, mãos e acessórios
a cada quadro. Preservamos as proporções e as cores, não a pose única do GIF.

## Estudo do comportamento anterior

- `sininho.js` é o ator: mantém 28 humores e 25 gestos públicos, além de
  comemoração, toque, arrasto, fala e gestos internos. Opera por molas em
  subpassos de até 1/240 s, agendas curtas e espera entre reações. A Canvas 2D
  já recebia pálpebras independentes, boca, rotação/altura de cada sobrancelha,
  pupilas, pés, badalo e bochecha. O antigo caminho WebGL simplificava isso
  para seis humores e não recebia vários canais.
- A voz em `voz-novidades.js` marca a forma da boca a cada 50 ms, pelo mesmo
  relógio do áudio. O WebGL anterior ignorava essa forma e alternava a boca
  por conta própria. Agora a trilha controla quatro visemas; a coarticulação
  dura até 32 ms. Sem voz, expressões e gestos usam a biblioteca de 15 formas
  e transições mais lentas. Se mudar o humor durante a fala, a boca volta ao
  novo humor no final, não ao anterior.
- Piscada, piscadela, sobrancelha e direção/tamanho da pupila são independentes.
  Pupilas conservam brilho e seguem o olhar, inclusive na tontura. Apertar
  o rosto reage na bochecha e muda a abertura do olho do lado tocado.
  Lágrimas, coração, estrela, cifrão, espiral, olhos em X e óculos são
  desenhados no mesmo ator, não trocam o boneco inteiro por uma figura.
- Corpo e acessórios têm movimentos em tempos diferentes: antecipa ao
  agachar, assenta depois do salto, os pés alternam apoio, e o badalo atrasa.
  Ombro, cotovelo e punho seguem em cadeia. A cobertura do guarda-chuva
  flexiona em relação à haste, mas a haste usa o mesmo ponto e ângulo que
  os dedos. Toques no rosto e braços cruzados movem o punho até o alvo sem
  saltar diretamente à pose final.
- O mesmo ator é usado em Pessoal (incluindo clima, assistente, bem-estar,
  finanças e cartões vazios), Trabalho, entrada, cadastro, guia, novidades,
  conquistas, amigos, companheiro e artes geradas pelo app. A transição Pessoal /
  Trabalho não usa mais o boneco paralelo; os retratos do palco são do próprio
  ator. A abertura preserva os quatro roteiros e termina no ícone oficial, que
  não foi redesenhado. Na apresentação pública, as poses estáticas seguem a
  mesma arte.
- Menos movimento: a roupa e a expressão continuam visíveis, mas o boneco não
  se balança ou pula. Existe plano de reserva em Canvas e restauração após
  perda do contexto WebGL. A aplicação mantém um único contexto do ator e
  diminui o trabalho quando ele sai da área visível.

## Verificação para publicar

- Rodar `npm test` e `npm run build`. Conferir os testes de visemas, pálpebras
  e pegada. Não incluir a migração de leitura de imagem ou serviços do Worker
  nessa entrega visual.
- Conferir a abertura, ambos os espaços, as abas e o tempo em uma conta de
  teste, incluindo chuva forte, noite sem chuva e o primeiro retrato gerado.
  Verificar toque, aceno dos dois lados, fala com áudio, fotos exportadas e
  carregamento sem rede.
- Repetir em Safari de iPhone real, com menos movimento ligado e desligado,
  e confirmar que o uso de bateria/fluidez não regrediu. A prévia automatizada
  no Chromium não substitui essa etapa nem a revisão em produção.

### Revisão visual: usar a pintura, não reinterpretar o desenho

O ator em `js/lembra/original.js` usa o RGBA usado no GIF aprovado. A silhueta, a boca aberta,
os olhos, os arcos das sobrancelhas, o badalo e a mão fechada no guarda-chuva vêm da pintura.
As máscaras geradas separam o material dos olhos, da boca e das sobrancelhas, o que permite
animar cada parte sem trocar o personagem nem exibir uma sequência de GIF. Na chuva, um mesmo
deslocamento mantém palma e cabo alinhados; só a borda do tecido recebe a ondulação adicional.
Sem o guarda-chuva, a pintura ganha braços livres que recebem as juntas e poses do Rig.
O Canvas de compatibilidade mantém a mesma arte com movimentos simplificados.
A versão em produção depende de checagem em iPhone/Safari e do build de publicação normal.

### Segunda revisão: braço como parte do personagem

Fora da chuva, a geometria de ombro, cotovelo, punho, palma e dedos usa uma superfície contínua.
Os comprimentos, curvas e pivôs são retargeteados para a anatomia da pintura aprovada, em vez de
colar o recorte da mão na lateral. A transição dos dedos se dá no espaço da articulação, não
por transparência entre duas imagens. Alcances de contato passam à frente da pintura; o braço
que repousa permanece atrás dela. A mão e os objetos usam a mesma posição de punho.
A chuva continua com a mão e o cabo da pintura original. Este conjunto é uma prévia para
comparação dos dez GIFs; não é uma versão publicada.
