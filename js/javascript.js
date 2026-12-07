var nome
var opcao
var preco = 0
var tamanho
var adicionais
var valortotal = 0
var sabor
var retirada
var enderecocliente
var pagamento

nome=prompt("Seja bem-vindo à Emporio's Pizza, informe seu nome:")
opcao=parseInt(prompt("Agradecemos a sua preferência, "+nome+", escolha o tamanho desejado para sua pizza. Digite o número da opção desejada: 1-Tamanho: Pequena, Valor:R$30,00; 2-Tamanho: Média, Valor:R$45,00; 3-Tamanho: Grande, Valor: R$60,00; 4-Tamanho: Família, Valor: R$80,00"))
switch(opcao)
{
    case 1:
        {
            preco+=30
            tamanho="Pequena"
            break
        }
    case 2:
        {
            preco+=45
            tamanho="Média"
            break
        }
    case 3:
        {
            preco+=60
            tamanho="Grande"
            break
        }
    case 4:
        {
            preco+=80
            tamanho="Familía"
            break
        }
}

opcao2=parseInt(prompt(nome+" escolha o sabor para a sua pizza. Digite o número da opção que deseja: 1-Sabor: Muçarela, Acréscimo: R$0,00; 2-Sabor: Calabresa, Acréscimo: R$0,00; 3-Frango com Catupiry, Acréscimo: R$5,00; 4-Sabor: Portuguesa, Acréscimo:R$8,00."))
switch(opcao2)
{
    case 1:
        {
            sabor="Muçarela"
            break
        }
    case 2:
        {
            sabor="Calabresa"
            break
        }
    case 3:
        {
            sabor="Frango com Catupiry"
            preco+=5
            break
        }
    case 4:
        {
            sabor="Portuguesa"
            preco+=8
            break
        }

}

adicionais=confirm(nome+" deseja algum adicional?")
if(adicionais)
{
    opcao3=parseInt(prompt("Quais adicionais voce deseja? 1 - Para somente Borda recheada, Valor add: R$10,00; 2 - Para somente refrigerante, Valor add: R$8,00; 3 - Deseja os dois produtos, Valor add: R$18,00."))
    switch(opcao3)
    {
        case 1:
            {
                adicionais="Borda Recheada"
                preco+=10
                break
            }
        case 2:
            {
                adicionais="Refrigerante"
                preco+=8
                break
            }
        case 3:
            {
                adicionais="Refrigerante e Borda Recheada"
                preco+=18
                break
            }
    }
}

opcao4=parseInt(prompt(nome+" você deseja a retirada em estabelecimento ou a entrega em domicílio? 1-Para entrega em domicílio com taxa de R$7,00; 2-Para retirada no estabelecimento com nenhuma taxa."))
switch(opcao4)
{
    case 1:
        {
            retirada="Domicílio"
            preco+=7
            enderecocliente=prompt("Digite o seu endereço:")
            break
        }
    case 2:
        {
            retirada="estabelecimento"
            enderecocliente="Retirada no Estabelecimento Emporio's Pizza."
            break
        }
}

opcao5=parseInt(prompt(nome+" qual forma de pagamento você deseja? 1-Pix, Desconto: 10%; 2-Dinheiro, Desconto: 5%, 3-Cartão Débito, Desconto: nenhum, 4-Cartão Crédito, Desconto:3%."))
switch(opcao5)
{
    case 1:
    {
        valortotal=preco*0.90
        pagamento="Pix"
        break
    }
    case 2:
    {
        valortotal=preco*0.95
        pagamento="Dinheiro"
        break
    }
    case 3:
    {
        valortotal=preco
        pagamento="Cartão Débito"
        break
    }
    case 4:
    {
        valortotal=preco*0.97
        pagamento="Cartão Crédito"
        break
    }
}

confirmacao=confirm("Deseja confirmar o pedido? \n Cliente: "+nome+"\n Tamanho: "+tamanho+" \n Sabor: "+sabor+" \n Adicionais: "+adicionais+" \n Endereço: "+enderecocliente+" \n Pagamento: "+pagamento+" \n Subtotal(sem desconto):R$"+preco+" \n Valortotal(Com Desconto):R$"+valortotal)
if(confirmacao)
{
    alert("Pedido confirmado com sucesso! Obrigado pela preferência, "+nome+"!")
}
else
{
    alert("Pedido cancelado! Agradecemos a sua visita, "+nome+".")
}