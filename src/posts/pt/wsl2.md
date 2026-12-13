---
title: Como começar a usar o WSL2
date: 2024-04-11
archiveOrder: 4
tags: [WSL2, Linux, Programação]
---

Um colega de trabalho se surpreendeu quando viu que eu usava Windows no notebook. Expliquei que conseguia trabalhar no Linux e continuar usando os aplicativos e jogos que tinha no Windows, tudo na mesma máquina.

A ferramenta que uso pra isso é o Windows Subsystem for Linux, ou WSL. Com ele, consigo abrir o terminal do Ubuntu no Windows e usar as ferramentas de desenvolvimento com as quais estou acostumado. Quando termino de trabalhar e quero jogar, não preciso reiniciar o computador pra trocar de sistema.

## Por que Ubuntu?

Ubuntu, Debian e Fedora são distribuições Linux. Cada uma reúne o kernel Linux, programas e ferramentas para instalar e atualizar pacotes. Vou usar o Ubuntu aqui porque é a distribuição que o WSL instala por padrão.

## A primeira instalação

No Windows 11 ou no Windows 10 a partir da versão 2004 (build 19041), abra o PowerShell como administrador e execute o comando abaixo.

```powershell
wsl --install
```

Reinicie o computador. Na primeira vez que abrir o Ubuntu, você vai criar um usuário e uma senha para o ambiente Linux. A senha não aparece enquanto você digita.

Já no terminal do Ubuntu, atualize a lista de pacotes e depois os programas instalados.

```bash
sudo apt update && sudo apt upgrade
```

## Como sei se estou usando o WSL2?

Volte ao PowerShell e liste as distribuições instaladas.

```powershell
wsl --list --verbose
```

Procure a linha do Ubuntu. Se a coluna `VERSION` mostrar `2`, você está usando o WSL2. Essa é a versão padrão nas instalações novas.

## Posso ter mais de uma distribuição?

Sim. Pra ver as opções disponíveis, rode o comando abaixo no PowerShell.

```powershell
wsl --list --online
```

Se quiser experimentar o Debian, por exemplo, você pode instalá-lo e depois abri-lo pelo nome.

```powershell
wsl --install -d Debian
wsl -d Debian
```

Pra definir o Ubuntu como padrão, use o nome que apareceu na lista de distribuições instaladas.

```powershell
wsl --set-default Ubuntu
```

Daí em diante, basta digitar `wsl` no PowerShell pra entrar no ambiente padrão.

*Revisei os passos de instalação para esta edição com base na [documentação da Microsoft](https://learn.microsoft.com/pt-br/windows/wsl/install).*
