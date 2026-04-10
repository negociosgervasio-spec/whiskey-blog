export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}

export const MOCK_POSTS: BlogPost[] = [
  {
    id: "guia-iniciantes-degustar",
    title: "Guia para Iniciantes: Como Degustar Whiskey",
    excerpt: "Descubra os passos fundamentais para apreciar os aromas, sabores e texturas do seu whiskey favorito. Desde a escolha do copo até o final na boca.",
    content: "Degustar whiskey é uma arte que requer paciência e atenção. Não se trata apenas de beber, mas de experimentar cada nuance que a bebida oferece. O primeiro passo é escolher o copo adequado; um copo tipo Glencairn é ideal para concentrar os aromas. Em seguida, observe a cor: é dourado claro ou âmbar escuro? Isso dará pistas sobre sua idade e o tipo de barril utilizado.\n\nAo cheirar o whiskey, faça-o suavemente. Mantenha a boca levemente aberta para que os vapores de álcool não sobrecarreguem o seu nariz. Busque notas de baunilha, caramelo, frutas ou fumaça. Por fim, tome um pequeno gole. Deixe rolar pela sua língua. É doce, picante, amadeirado? O final, ou retrogosto, dirá quanto tempo esses sabores perduram. Com a prática, cada taça será uma nova aventura.",
    imageUrl: "https://images.unsplash.com/photo-1559741799-ac18c718d652?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGlza2V5JTIwZ2xhc3MlMjBkYXJrfGVufDF8fHx8MTc3NTU4NDQzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Guias",
    date: "12 Mar 2026",
    author: "Carlos Mendonça",
    readTime: "5 min"
  },
  {
    id: "melhores-single-malts-2026",
    title: "Os Melhores Single Malts Escoceses de 2026",
    excerpt: "Nossa seleção anual dos puros maltes que estão definindo o ano. Joias de Islay, Speyside e das Highlands.",
    content: "O ano de 2026 trouxe algumas das expressões mais interessantes de Single Malts escoceses que vimos na última década. As destilarias de Speyside continuaram sua tradição de elegância com notas frutadas, enquanto Islay continua dominando o terreno da fumaça e da turfa.\n\nEntre os favoritos deste ano, destaca-se a edição limitada de Lagavulin, que oferece uma fumaça profunda, mas incrivelmente doce. Por outro lado, Glenmorangie nos surpreendeu com uma maturação experimental em barris de vinho tinto que traz notas de frutas vermelhas e chocolate amargo. Seja qual for a sua preferência, este é um ótimo ano para ser um amante do Scotch.",
    imageUrl: "https://images.unsplash.com/photo-1529060532150-a0c935a6d6e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGlza2V5JTIwYmFycmVsc3xlbnwxfHx8fDE3NzU1ODQ0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Resenhas",
    date: "28 Fev 2026",
    author: "Helena Rios",
    readTime: "8 min"
  },
  {
    id: "bourbon-vs-rye",
    title: "Bourbon vs. Rye: Qual é a diferença?",
    excerpt: "Uma exploração profunda sobre as diferenças na produção, no sabor e na história dos dois grandes whiskeys americanos.",
    content: "Se você se aventurar no mundo do whiskey americano, logo encontrará o grande dilema: Bourbon ou Rye? Ambos compartilham raízes, mas seus perfis de sabor não poderiam ser mais diferentes. O Bourbon, para ser considerado como tal, deve ser feito com pelo menos 51% de milho. Isso lhe confere seu característico sabor doce, com fortes notas de baunilha, caramelo e carvalho novo.\n\nPor outro lado, o whiskey Rye (centeio) deve ter pelo menos 51% de centeio. O centeio é um grão mais robusto e rústico, resultando em um destilado mais seco, condimentado e, muitas vezes, com notas de pimenta preta, canela ou frutas assadas. Se você busca doçura e suavidade, o Bourbon é seu amigo; se prefere um final seco e com caráter condimentado, o Rye será sua escolha ideal para a coquetelaria clássica.",
    imageUrl: "https://images.unsplash.com/photo-1557280897-271772a62f0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3VyYm9uJTIwZ2xhc3MlMjBpY2V8ZW58MXx8fHwxNzc1NTg0NDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Educação",
    date: "15 Fev 2026",
    author: "Javier Varela",
    readTime: "6 min"
  },
  {
    id: "renascimento-whiskey-japones",
    title: "O Renascimento do Whiskey Japonês",
    excerpt: "Como o Japão passou de um segredo bem guardado a dominar as competições internacionais de whiskey.",
    content: "O whiskey japonês deixou de ser uma curiosidade para se tornar um dos destilados mais procurados (e escassos) do mundo. Tudo começou há um século com Masataka Taketsuru e Shinjiro Torii, que combinaram o meticuloso artesanato japonês com as técnicas tradicionais escocesas.\n\nHoje, destilarias como Yamazaki, Hakushu e Yoichi estão produzindo expressões que rivalizam com os melhores Single Malts do planeta. A atenção aos detalhes, desde o uso de água de nascente cristalina até a fermentação na madeira, resulta em líquidos de uma suavidade e complexidade surpreendentes. No entanto, essa popularidade trouxe consigo uma escassez de garrafas com declaração de idade, fazendo com que colecionadores de todo o mundo disputem por elas.",
    imageUrl: "https://images.unsplash.com/photo-1613126954862-04379c95d9af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHdoaXNrZXklMjBib3R0bGV8ZW58MXx8fHwxNzc1NTg0NDM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Cultura",
    date: "05 Fev 2026",
    author: "Helena Rios",
    readTime: "7 min"
  },
  {
    id: "coqueteis-classicos-whiskey",
    title: "5 Coquetéis Clássicos que todo amante de Whiskey deve conhecer",
    excerpt: "Do Old Fashioned ao Manhattan, ensinamos a preparar as bebidas que fizeram história.",
    content: "O whiskey não é apreciado apenas puro ou com gelo; ele também é a base de alguns dos coquetéis mais elegantes e duradouros da história. Saber preparar um bom coquetel é uma habilidade essencial.\n\n1. Old Fashioned: O rei indiscutível. Açúcar, angostura bitters, gelo e um bom bourbon ou rye. Simples e perfeito.\n2. Manhattan: A combinação de rye whiskey, vermute doce e bitters cria um perfil herbal e sofisticado.\n3. Whiskey Sour: A mistura perfeita de força, doçura e acidez, coroado com uma espuma de clara de ovo.\n4. Boulevardier: O primo sombrio do Negroni. Substitui-se o gin por bourbon, misturado com Campari e vermute doce.\n5. Mint Julep: Frescor do sul em sua expressão máxima. Hortelã fresca, açúcar, gelo picado e muito bourbon.",
    imageUrl: "https://images.unsplash.com/photo-1665610969769-b334e8bed838?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3VyaW5nJTIwd2hpc2tleXxlbnwxfHx8fDE3NzU1ODQ0Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Coquetelaria",
    date: "20 Jan 2026",
    author: "Carlos Mendonça",
    readTime: "5 min"
  }
];