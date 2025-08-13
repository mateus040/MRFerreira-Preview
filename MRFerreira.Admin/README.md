# Painel Administrativo - MRFerreira

# 🚀 Executando a aplicação

**1. Clone o repositório (link abaixo)**:
```
git clone https://github.com/mateus040/MRFerreira.git
```

**2. Entre na pasta MRFerreira.Admin  e execute o seguinte comando:**
```
npm i
```

**3. Procure pelo arquivo .env.example**
```
Renomear ele para >>> .env
```

**4. Adicione a URL de acesso a API do Painel Administrativo**
```
VITE_API_URL= (normalmente utilizado: http://127.0.0.1:8000/api)
```

**5. Por fim, execute esse comando para iniciar a aplicação**
```
npm run dev
```


# 🔥 Configurando conexão com o Firebase

A aplicação conta com uma integração com o Firebase, onde o mesmo é utilizado para armazenamento das imagens cadastradas, e com isso, é necessário realizar a seguinte configuração

**1. Acesse seu arquivo `.env` e configure as seguintes variáveis:**
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```
**Para ter acesso as credenciais, é necessário acessar o Painel do [Firebase Console](https://firebase.google.com/?hl=pt-br) e acessar as configurações do projeto, onde será possível encontrar as credenciais necessárias para preencher as variáveis citadas.**

# Linguagens utilizadas
- ReactJS - Versão: **18.3.1**
- TypeScript - Versão: **5.2.2**
- TailwindCSS - Versão: **3.4.9**
- Vite - Versão: **5.3.4**
