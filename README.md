# 📲 DA-Scanner: Sistema de Gestão de Presença Acadêmica

Sistema automatizado de controle de presença que utiliza **QR Codes**, **Google Apps Script** e **Python**. O projeto permite a leitura instantânea de RAs, registro em tempo real em planilhas na nuvem e cálculo automático de tempo de permanência.

## 🚀 Funcionalidades

* **Geração em Massa:** Script Python para converter listas de alunos (CSV) em QR Codes individuais.
* **Scanner Web:** Interface responsiva que transforma qualquer smartphone em um leitor de QR Code sem necessidade de instalar apps.
* **Backend Serverless:** Utiliza Google Apps Script como API para processar dados e gerenciar o banco de dados.
* **Auto-Provisionamento:** O sistema cria automaticamente novas abas na planilha para cada novo evento detectado.
* **Inteligência de Dados:** Cálculo automático de tempo de permanência (Diferença entre Entrada e Saída).

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia |
| --- | --- |
| **Frontend** | HTML5, CSS3, JavaScript, [Html5-QRCode](https://github.com/mebjas/html5-qrcode) |
| **Backend** | Google Apps Script (JavaScript Engine) |
| **Banco de Dados** | Google Sheets API |
| **Automação** | Python 3.x, Pandas, QRCode Library |

## 📋 Arquitetura do Sistema

1. **Geração:** O script Python lê um arquivo `alunos.csv`, normaliza os dados e gera imagens de QR Code contendo `RA|Nome`.
2. **Captura:** O monitor acessa a página web, seleciona o evento (ex: "Semana de SI") e escaneia o código do aluno.
3. **Processamento:** O Apps Script recebe o POST, verifica se a aba do evento existe (se não, cria com cabeçalhos) e registra o log.
4. **Lógica de Saída:** Ao registrar uma "Saída", o sistema busca a última "Entrada" correspondente e calcula o tempo total em minutos.

## 🔧 Como Instalar

### 1. Backend (Google Apps Script)

1. Crie uma nova Planilha Google.
2. Vá em `Extensões > Apps Script`.
3. Cole o código contido em `backend/main.gs`.
4. Clique em **Implantar > Nova Implantação > App da Web**.
5. Configure para "Qualquer pessoa" ter acesso e copie a URL gerada.

### 2. Frontend (Web Scanner)

1. No arquivo `index.html`, substitua `URL_DO_APPS_SCRIPT` pela URL que você copiou no passo anterior.
2. Hospede o arquivo (GitHub Pages, Firebase ou servidor local).

### 3. Gerador de QR Codes (Python)

1. Instale as dependências:
```bash
pip install qrcode
pip install pandas
```


2. Coloque seu arquivo `alunos.csv` na pasta raiz.
3. Execute:
```bash
python gerador_qr.py
```



## 📊 Visualização de Dados

Como os dados são salvos de forma estruturada no Google Sheets, o projeto está pronto para ser conectado ao **Power BI** ou **Looker Studio**, permitindo visualizar:

* Picos de entrada por horário.
* Total de alunos únicos por evento.
* Média de tempo de permanência nas palestras.

---

### 📄 Licença

Este projeto foi desenvolvido para o **Diretório Acadêmico de Sistemas de Informação**. Sinta-se à vontade para clonar e adaptar.