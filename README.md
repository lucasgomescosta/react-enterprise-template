# 🚀 React Enterprise Template

Template frontend **enterprise-ready** construído com **React + Vite + TypeScript**, seguindo boas práticas de arquitetura para aplicações escaláveis, inspirado em padrões de backend (Spring Boot).

---

## 📌 Objetivo

Este projeto serve como **base reutilizável (starter/template)** para sistemas administrativos modernos, com:

* Arquitetura modular por feature
* Integração pronta com backend (ex: Spring Boot + JWT)
* Estrutura escalável e organizada
* Boas práticas de mercado

---

## 🧱 Stack utilizada

* ⚛️ React 19
* ⚡ Vite
* 🔷 TypeScript
* 🎨 TailwindCSS
* 🔐 Axios + Interceptors
* 🧠 Zustand (state management)
* 📋 React Hook Form + Zod (validação)
* 🔔 Sonner (toast)
* 🧹 ESLint + Prettier

---

## ✨ Funcionalidades incluídas

* 🔐 Autenticação com JWT
* 🔄 Refresh Token automático
* 🚫 Proteção de rotas (PrivateRoute)
* 👮 Controle de acesso por perfil (roles)
* 🌙 Tema claro/escuro
* 🔄 Loading global
* 🔔 Toast global
* 📊 Tabela com paginação
* 🔍 Filtros administrativos
* 🧩 Estrutura modular (feature-based)
* 📁 Alias de import (`@/`)

---

## 📂 Estrutura do projeto

```bash
src/
├─ app/           # Router, providers
├─ components/    # Componentes reutilizáveis
├─ features/      # Módulos de negócio (auth, usuários, etc)
├─ services/      # API + interceptors
├─ shared/        # Utils, hooks, stores globais
├─ styles/        # CSS global
```

---

## ⚙️ Configuração

### 1️⃣ Clonar o projeto

```bash
git clone https://github.com/seu-usuario/react-enterprise-template.git
cd react-enterprise-template
```

---

### 2️⃣ Instalar dependências

```bash
npm install
```

---

### 3️⃣ Configurar variáveis de ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
VITE_API_URL=http://localhost:8080
```

---

### 4️⃣ Rodar o projeto

```bash
npm run dev
```

Acesse:
👉 http://localhost:5173

---

## 🔐 Integração com backend (Spring Boot)

### Exemplo de resposta de login:

```json
{
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token",
  "user": {
    "id": "1",
    "name": "Lucas Gomes",
    "email": "lucas@email.com",
    "roles": ["ADMIN"]
  }
}
```

---

### Endpoint esperado:

```http
POST /auth/login
POST /auth/refresh
```

---

## 🧠 Arquitetura

Este template segue o padrão:

* **Feature-based architecture**
* Separação por responsabilidade (pages, services, hooks, types)
* Similar ao padrão backend (Controller → Service → DTO)

---

## 📦 Scripts disponíveis

```bash
npm run dev       # Inicia o projeto
npm run build     # Build para produção
npm run preview   # Preview do build
npm run lint      # Verifica erros de lint
npm run format    # Formata código com Prettier
```

---

## 🧹 Padrões de código

* ESLint configurado
* Prettier integrado
* Imports com alias `@/`
* Organização modular escalável

---

## 📄 Licença

Este projeto está sob a licença MIT.

---

## 👨‍💻 Autor

Desenvolvido por **Lucas Gomes**
💼 Full Stack Developer (Java + React)
🔗 [LinkedIn](https://www.linkedin.com/in/lucas-gomes-843779111/)

---

## ⭐ Se esse projeto te ajudou...

Deixe uma ⭐ no repositório e use como base para seus projetos 🚀
