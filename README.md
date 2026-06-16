# Smart Parking System 🚗

Sistema Inteligente de Gerenciamento de Estacionamento desenvolvido como Trabalho de Conclusão de Curso (TCC), com monitoramento em tempo real das vagas disponíveis utilizando sensores ultrassônicos, integração com banco de dados e dashboard web.

## Objetivo

Desenvolver uma solução de baixo custo para controle e monitoramento de vagas de estacionamento, permitindo o acompanhamento em tempo real da ocupação das vagas e melhorando a experiência dos usuários.

## Funcionalidades

- Monitoramento de vagas utilizando sensores ultrassônicos
- Atualização automática do status das vagas
- Exibição de vagas disponíveis em tempo real
- Controle de entrada e saída de veículos
- Abertura automática da cancela por sensor de presença
- Dashboard web para visualização das informações
- Integração com banco de dados
- Indicadores visuais através de LEDs
- Display informativo para exibição de dados do estacionamento

## Arquitetura do Projeto

```text
Sensores Ultrassônicos
        │
        ▼
     Arduino
        │
        ▼
 Banco de Dados
        │
        ▼
 Dashboard Web
        │
        ▼
 Monitor de Exibição
````

## Tecnologias Utilizadas

### Hardware

* Arduino
* Sensores Ultrassônicos HC-SR04
* LEDs Indicadores
* Sensor de Presença
* Display Informativo

### Software

* HTML5
* CSS3
* JavaScript
* MySQL
* Comunicação Serial USB

## Estrutura do Sistema

### Entrada

* Sensor identifica a aproximação do veículo
* Sistema verifica a disponibilidade de vagas
* Cancela é liberada automaticamente
* Quantidade de vagas é atualizada no painel

### Estacionamento

* Sensores monitoram continuamente as vagas
* Ocupação é registrada no banco de dados
* Dashboard exibe a situação em tempo real

### Saída

* Sistema detecta a saída do veículo
* Vaga é marcada como disponível
* Painel é atualizado automaticamente

## Quantidade de Vagas

* Total de vagas: 8
* Vagas monitoradas por sensores: 6

## Futuras Melhorias

* Aplicativo móvel para monitoramento
* Integração com câmeras
* Identificação por reconhecimento de placas
* Dashboard responsivo
* Relatórios de utilização
* Estatísticas de ocupação
* Integração com QR Code
* Controle de acesso por RFID

## Resultados Esperados

* Redução do tempo de procura por vagas
* Melhor organização do estacionamento
* Monitoramento em tempo real
* Baixo custo de implementação
* Facilidade de expansão para estacionamentos maiores

## Autor

Olivar Neto

Curso: Análise e Desenvolvimento de Sistemas

## Licença

Projeto acadêmico desenvolvido para fins educacionais.

```
```
