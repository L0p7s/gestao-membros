# Gestão de Membros 👤

Sistema para cadastro e gerenciamento de membros

## Tecnologias

- **Backend:** Java 17 + Spring Boot + H2 Database
- **Frontend:** TypeScript + React + Vite + Axios

## Como rodar

### Pré-requisitos
- Java 17+
- Node.js 18+
- Git

### Backend

```bash
cd api
./mvnw spring-boot:run
```

O backend sobe em `http://localhost:8080`

> O banco H2 roda em memória. Para acessar o console: `http://localhost:8080/h2-console`
> - JDBC URL: `jdbc:h2:mem:membrosdb`
> - User: `sa`
> - Password: *(vazio)*

### Frontend

```bash
cd frontend
npm install
npm run dev
```

O frontend sobe em `http://localhost:5173`

## Funcionalidades

- Cadastro de membros com validação de CPF real
- Restrição de cadastro para menores de 18 anos
- CPF armazenado apenas como números no banco
- Impedimento de CPF duplicado
- Listagem com estado visual para lista vazia
- Alertas claros de erro de validação
- Campo de CPF com máscara amigável

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/api/membros` | Lista todos os membros |
| POST | `/api/membros` | Cadastra novo membro |
| DELETE | `/api/membros/{id}` | Remove um membro |
