# Site Público - MRFerreira

# 🚀 Executando a aplicação

**1. Clone o repositório (link abaixo)**:
```
git clone https://github.com/mateus040/MRFerreira.git
```

**2. Entre na pasta MRFerreira.Web  e execute o seguinte comando:**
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

# 👤 Configurando informações do usuário

No formulário de contato da aplicação, há uma seção para informar as informações de contato do usuário dono da MRFerreira, com isso, é necessário realizar a seguinte configuração:

**1. Acesse seu arquivo `.env` e configure as seguintes variáveis:**
```
VITE_EMAIL_PRIMARY=
VITE_EMAIL_SECONDARY=
```

# 📞 Configurando informações para o contato via WhatsApp

Dentro da aplicação, é possível entrar em contato com o dono da MRFerreira via Whatsapp, para isso, é necessário realizar a seguinte configuração:

**1. Acesse seu arquivo `.env` e configure as seguintes variáveis:**
```
VITE_APP_URL= (essa variável remete a URL do site público, no qual será enviada juntamente com a mensagem pré-definida enviada ao dono da MRFerreira)
VITE_WHATSAPP_NUMBER= (número do WhatsApp do dono da MRFerreira)
```

# Linguagens utilizadas
- ReactJS - Versão: **18.3.1**
- TypeScript - Versão: **5.5.3**
- TailwindCSS - Versão: **3.4.9**
- Vite - Versão: **5.4.0**
