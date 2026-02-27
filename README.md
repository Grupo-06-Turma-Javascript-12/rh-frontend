# elevate. — Sistema de RH · Frontend

> Landing page institucional do sistema de RH da **elevate.**, desenvolvida como projeto integrador do bloco 3. Grupo 06 da Turma JavaScript 12.

---

## 📌 Sobre o projeto

O **elevate. RH** é uma aplicação web de página única (SPA) que apresenta os módulos e planos de preço de um sistema de gestão de pessoas. A navegação entre as páginas acontece de forma dinâmica, sem recarregar o navegador, utilizando gerenciamento de estado com React.

O projeto conta com três páginas principais:

- **Home** — apresentação da empresa, destaques dos módulos de RH e formulário de contato
- **Sobre nós** — história da empresa, valores, estatísticas e equipe
- **Serviços & Preços** — todos os 8 módulos de RH com detalhes, e 3 planos de assinatura com toggle mensal/anual

---

## 🛠️ Tecnologias

<p>
  <img src="https://img.shields.io/badge/React-18.x-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.x-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
</p>

| Tecnologia | Uso |
|---|---|
| [React](https://react.dev/) | Biblioteca de interface |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS](https://tailwindcss.com/) | Estilização utilitária |
| [Vite](https://vitejs.dev/) | Bundler e servidor de desenvolvimento |

---

## 📁 Estrutura de pastas

```
rh-frontend/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── src/
    ├── App.tsx              # Componente raiz, controla navegação
    ├── main.tsx             # Ponto de entrada
    ├── index.css            # Diretivas do Tailwind
    ├── types/
    │   └── index.ts         # Interfaces e tipos TypeScript
    ├── data/
    │   └── services.ts      # Dados dos módulos e planos de preço
    ├── components/
    │   ├── Navbar.tsx
    │   ├── Footer.tsx
    │   ├── ContactForm.tsx
    │   ├── StatCard.tsx
    │   ├── TeamMember.tsx
    │   ├── ValueCard.tsx
    │   ├── ServiceDetailModal.tsx
    │   └── index.ts
    └── pages/
        ├── HomePage.tsx
        ├── SobrePage.tsx
        ├── ServicesPage.tsx
        └── index.ts
```

---

## 🚀 Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- npm (já vem com o Node.js)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Grupo-06-Turma-Javascript-12/rh-frontend.git

# 2. Entre na pasta
cd rh-frontend

# 3. Instale as dependências
npm install

# 4. Instale o Tailwind CSS (caso necessário)
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 5. Rode o servidor de desenvolvimento
npm run dev
```

Acesse em: `http://localhost:5173`

---

## 📦 Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção na pasta `dist/` |
| `npm run preview` | Visualiza a build de produção localmente |

---

## 👥 Equipe de Desenvolvimento 

Desenvolvido pelo **Grupo 06** da **Turma JavaScript 12**.

📧 grupo06turmajavascript12@gmail.com  
📍 Recife, PE

<table align="center">
  <tr>
    <td align="center">
      <a href="https://github.com/deboracamposs">
        <img src="https://github.com/deboracamposs.png" width="120px;" alt="Foto de Débora Campos"/><br>
        <sub><b>Débora Campos</b></sub>
      </a><br>
      👩🏻‍💼
    </td>
    <td align="center">
      <a href="https://github.com/paulobrandao26">
        <img src="https://github.com/paulobrandao26.png" width="120px;" alt="Foto de Paulo Brandão"/><br>
        <sub><b>Paulo Brandão</b></sub>
      </a><br>
      👨🏻‍💼
    </td>
    <td align="center">
      <a href="https://github.com/rafaelbernardodev">
        <img src="https://github.com/rafaelbernardodev.png" width="120px;" alt="Foto de Rafael Bernardo"/><br>
        <sub><b>Rafael Bernardo</b></sub>
      </a><br>
      👨🏻‍💼
    </td>
    <td align="center">
      <a href="https://github.com/ThaysPei">
        <img src="https://github.com/ThaysPei.png" width="120px;" alt="Foto de Thais Peixoto"/><br>
        <sub><b>Thais Peixoto</b></sub>
      </a><br>
      👩🏻‍💼
    </td>
    <td align="center">
      <a href="https://github.com/WyrmsCordeiro">
        <img src="https://github.com/WyrmsCordeiro.png" width="120px;" alt="Foto de Wyrms Cordeiro"/><br>
        <sub><b>Wyrms Cordeiro</b></sub>
      </a><br>
      👨🏻‍💼
    </td>
  </tr>
</table>
