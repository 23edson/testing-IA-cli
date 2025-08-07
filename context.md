# 1. Contexto e Visão Geral
O projeto visa desenvolver uma aplicação web voltada para gestão de frota de caminhões, como uma alternativa mais simples e customizável às soluções disponíveis no mercado. O foco principal é atender empresas transportadoras que buscam mais controle sobre seus veículos e motoristas, com uma solução mais enxuta e adaptável.

A aplicação será composta por um backend em Node.js, utilizando o framework Express com TypeScript, e um frontend em ReactJS, com build feito pelo Vite. O banco de dados será em memória, voltado a fins de demonstração ou MVP inicial.

A solução oferecerá uma API RESTful para o gerenciamento de veículos e motoristas, além de uma funcionalidade para associar motoristas aos veículos disponíveis. O frontend contará com três telas principais:

* Cadastro de veículos

* Cadastro de motoristas

* Consulta de veículos associados por motorista


# 2. O Problema
A maioria das soluções atuais para gestão de frotas está integrada a grandes sistemas ERP, o que torna o acesso a essas ferramentas caro, complexo e muitas vezes excessivo para empresas que desejam apenas controlar sua frota.

Existe uma lacuna no mercado para uma aplicação focada exclusivamente no gerenciamento de frotas, que seja mais acessível, simples de usar e independente de outros sistemas corporativos. Empresas transportadoras, especialmente de pequeno e médio porte, enfrentam dificuldades em gerenciar motoristas e veículos de forma eficiente, recorrendo muitas vezes a controles manuais ou planilhas.

# 3. Objetivos e Resultados Esperados
O principal objetivo do projeto é permitir o gerenciamento eficiente de veículos e motoristas, incluindo a associação entre ambos. O sistema deve oferecer uma experiência simples, clara e objetiva, permitindo que o cliente visualize facilmente quais motoristas estão associados a quais veículos, e vice-versa.

# Resultados esperados incluem:

* Cadastro e listagem de veículos e motoristas.

* Associação funcional entre motoristas e veículos.

* Interface visual intuitiva para consultar essas associações.

* Redução do uso de planilhas ou métodos manuais para controle de frota.

# 4. Escopo e Principais Funcionalidades
Dentro do escopo do projeto:

* Cadastro, edição, listagem e exclusão de veículos.

* Cadastro, edição e listagem de motoristas.

* Associação entre motoristas e veículos com validação de disponibilidade.

Interface web com três telas principais:

* Cadastro de veículos

* Cadastro de motoristas

* Consulta de veículos por motorista

* API RESTful com endpoints para as operações descritas.

* Banco de dados em memória para armazenamento temporário das informações.

Fora do escopo nesta etapa:

* Funcionalidades de rastreamento via satélite ou localização em tempo real.

* Integrações com ERPs ou outros sistemas externos.

* Persistência de dados em banco de dados relacional ou em nuvem.


# 5. Arquitetura ou Abordagem Técnica
O sistema será desenvolvido com uma arquitetura separada entre frontend e backend, permitindo maior flexibilidade no desenvolvimento e na escalabilidade futura.

Backend:

* Desenvolvido em Node.js, com Express e TypeScript.

* Estrutura organizada segundo o padrão MVC (Model-View-Controller).

* Banco de dados em memória, adequado para fins de MVP e testes iniciais.

* API será RESTful e versionada, facilitando evoluções futuras sem quebra de compatibilidade.

Frontend:

* Desenvolvido em ReactJS, com Vite para otimização de build.

* Estrutura também baseada no padrão MVC, promovendo organização e separação de responsabilidades.

* Três telas principais: cadastro de veículos, cadastro de motoristas e consulta de veículos por motorista.