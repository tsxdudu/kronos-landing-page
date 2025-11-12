# FX Snowzin Landing Page

Landing page moderna e responsiva criada com Next.js 14, React, TypeScript e Tailwind CSS, inspirada no design do site FX Snowzin.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **React 18** - Biblioteca JavaScript para interfaces
- **TypeScript** - Superset tipado do JavaScript
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Ícones modernos

## 📋 Características

- ✅ Design moderno e profissional
- ✅ Totalmente responsivo
- ✅ Componentizado e reutilizável
- ✅ Animações suaves
- ✅ SEO otimizado
- ✅ Performance otimizada

## 🎨 Componentes

- **Header** - Navegação fixa com menu responsivo
- **Hero** - Seção principal com CTA
- **Features** - Recursos e benefícios
- **HowItWorks** - Processo em 4 passos
- **Pricing** - Planos e preços
- **Testimonials** - Depoimentos de clientes
- **FAQ** - Perguntas frequentes
- **CTA** - Chamada para ação final
- **Footer** - Rodapé com links e redes sociais

## 🛠️ Instalação

```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar servidor de produção
npm start
```

## 📱 Acesso

Após executar `npm run dev`, acesse:
- Local: http://localhost:3000

## 📂 Estrutura do Projeto

```
FX Snowzin-landing-page/
├── app/
│   ├── layout.tsx       # Layout principal
│   ├── page.tsx         # Página inicial
│   └── globals.css      # Estilos globais
├── components/
│   ├── Header.tsx       # Cabeçalho
│   ├── Hero.tsx         # Seção hero
│   ├── Features.tsx     # Recursos
│   ├── HowItWorks.tsx   # Como funciona
│   ├── Pricing.tsx      # Preços
│   ├── Testimonials.tsx # Depoimentos
│   ├── FAQ.tsx          # Perguntas
│   ├── CTA.tsx          # Call to action
│   └── Footer.tsx       # Rodapé
├── public/              # Arquivos estáticos
└── package.json         # Dependências

```

## 🎨 Personalização

### Cores

As cores podem ser customizadas no arquivo `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Customize aqui
  }
}
```

### Conteúdo

Edite os componentes em `/components` para alterar textos, imagens e funcionalidades.

## 📄 Licença

Este projeto é de código aberto para fins educacionais.

## 👨‍💻 Desenvolvimento

Desenvolvido com ❤️ usando as melhores práticas de desenvolvimento web moderno.
