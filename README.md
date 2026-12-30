# Marcos Mendes · Portfólio

O portfólio contém a Hero, Sobre mim, Trajetória, Projetos, Skills e Contato. As habilidades ficam em `src/components/SkillsSection.tsx`. Os canais de contato ficam em `src/components/contact/ContactSection.tsx`. Execute `node scripts/avatar.mjs --contact-only` para regenerar o modelo com o celular.

## Trajetória

Preencha as listas em `src/data/experience.ts`, `education.ts` e `certifications.ts`, na ordem de exibição desejada. Cada item precisa de um identificador único e dos campos obrigatórios da interface no mesmo arquivo. Para logos, use caminhos locais a partir de `public`, como `/logos/nome.webp`. Na ausência de logo, o cartão usa um ícone. Cada lista vazia mostra um aviso temporário que desaparece ao cadastrar o primeiro item.

## Projetos

Cadastre os projetos em `src/data/projects.ts` com um identificador numérico estável e um slug único. Os filtros são derivados das categorias em uso. Guarde as capas em `public/projects`. Os links só aparecem quando os campos correspondentes estão preenchidos. Informe `detailsUrl` quando a página interna estiver publicada. A JetBrains Mono é carregada localmente e sua licença está em `public/jetbrains-mono-OFL.txt`.

Para exibir o botão Meu currículo, inclua `public/curriculo.pdf` antes do build. O retrato em pé usa `public/models/sobre.glb`. Execute `node scripts/avatar.mjs --about-only` para regenerar apenas essa pose.

## Desenvolvimento

Use Node.js 22 ou 24 e execute `npm ci`. Inicie com `npm run dev` e abra http://localhost:3000. A Outfit variável é carregada por next/font/local. A licença está em public/outfit-OFL.txt.

Em ambientes que restringem conexões locais entre processos, use `npm run build -- --webpack` para compilar.

## Verificação

```sh
npm run lint
npx next typegen
npm run typecheck
npm run build
```

Compare a página em 1920 × 1080 com a captura em referencia. Confira também 1366 × 768, 768 × 1024 e 390 × 844, navegação por teclado e redução de movimento.

## Personagem

A Hero usa exclusivamente o modelo 3D de public/models/marcos.glb e quatro texturas WebP. Arraste horizontalmente para girar o personagem. Com movimento reduzido, o personagem responde ao cursor e ao arraste. Use “Ativar animações” para habilitar os movimentos automáticos. Em caso de falha, a página oferece uma nova tentativa.

O GLB é uma interpretação da vista frontal. As peças usam pivôs independentes. A animação acontece em tempo real no React Three Fiber. Para ajustar o personagem, edite scripts/avatar.mjs e execute na raiz do projeto com Node 24 e sharp disponível:

```sh
node scripts/avatar.mjs
node scripts/check-avatar.mjs
```

O primeiro comando substitui os arquivos gerados em public/models. O segundo verifica os nomes das peças animadas e gera model-preview.png com uma projeção frontal simplificada. Para conferir a iluminação final e as interações, abra a página com WebGL 2 e teste o cursor, a perda de foco e a preferência de movimento reduzido.

