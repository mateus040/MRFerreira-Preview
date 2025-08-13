# API - Site Público - MRFerreira

# 🚀 Executando a aplicação

**1. Clone o repositório (link abaixo)**
```
git clone https://github.com/mateus040/MRFerreira.git
```

**2. Entre na pasta MRFerreira.Web.API  e execute o seguinte comando**
```
composer i
```

**3. Procure pelo arquivo .env.example**
```
Renomear ele para >>> .env
```

**4. Altere as configurações do banco de dados para a sua configuração (utilizando as mesmas credenciais utilizadas na API do Painel Administrativo**
```
DB_CONNECTION=mysql
DB_HOST=
DB_PORT=
DB_DATABASE=
DB_USERNAME=
DB_PASSWORD=
```

**5. Logo em seguida, execute esses 2 comandos, nesta mesma ordem**
```
php artisan key:generate
php artisan serve
```

# 📧 Configurando envio de e-mail

A aplicação conta com uma lógica de envio de e-mails, e para utiliza-lá, é necessário configurar as seguintes variáveis com as credenciais de seu provedor de e-mail
```
MAIL_MAILER=
MAIL_HOST=
MAIL_PORT=
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_ENCRYPTION=
```

# 🔥 Configurando conexão com o Firebase

A aplicação conta com uma integração com o Firebase, onde o mesmo é utilizado para armazenamento das imagens cadastradas, e com isso, é necessário realizar a seguinte configuração

**1. Acesse esse a pasta `app` no caminho: `storage/app`, crie o arquivo `firebase-credentials.json` e configure os campos de acordo com as credenciais da sua conta do Firebase**
```
{
  "type": "service_account",
  "project_id":
  "private_key_id":
  "private_key"
  "client_email":
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url":,
  "universe_domain": "googleapis.com"
}

```
**Para conseguir as credenciais necessárias, é necessário gerar um nova chave privada no [Firebase Console](https://firebase.google.com/?hl=pt-br), onde ao gerar você pode baixar o arquivo JSON e move-lô para a pasta citada, facilitando a configuração dos valores.**


# ⚙  Testes da aplicação

**Execute o comando abaixo para executar todos os testes funcionais**
```
php artisan test
```

**Execute o comando abaixo para executar todos os testes unitários**
```
php artisan test --unit
```

**Para executar testes específicos, utilize o comando abaixo**
```
php artisan test --filter nomeDoTeste ou caminhoDoArquivoDeTest
```

# 📃  Documentação
Para acessar a documentação, bastar adicionar `api/docs` no domínio da aplicação
```
http://127.0.0.1:8000/api/docs
```

## Como utilizar
Primeiro verifique se o prefixo do endpoint está correto (api ou outro), depois bastar clicar no endpoint que deseja utilizar.
Para testar é preciso clicar no botão 'Try it out' e em seguida 'Execute', a resposta da requisição será uma das listadas no próprio exemplo do endpoint.

**Obs**: Os endpoints que possuem um cadeado 🔒 precisam de um token de autenticação para serem utilizados

# Linguagens utilizadas
- PHP - Versão: **8.2**
- Laravel - Versão: **11.9**
- MySQL - Versão: **8.0.37**
