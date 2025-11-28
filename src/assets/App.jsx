import Header from './componentes/homePage/header'
import Cards from './componentes/homePage/cards'
import AgendaCard from './componentes/homePage/agendamentoCard'
import taxaOcup from './images/trend.png'
import dinheiro from './images/dollar-symbol.png'
import clientes from './images/customer.png'
import agenda from './images/agenda.png'

function App () {
    return (
        <>
        <Header />
        <div className='sectionCards'>
            <Cards background={'linear-gradient(to top,rgb(50,50,200),rgb(100,100,250))'} icon={agenda} total={"12"} compar={"+12"} titulo={"Agendamento Hoje"}/>
            <Cards background={'linear-gradient(to top,rgb(0,180,180),rgb(0,150,150))'} icon={clientes} total={"248"} compar={"+12"} titulo={"Clientes Ativos"}/>
            <Cards background={'linear-gradient(to top,rgb(0,100,0),rgb(0,150,0))'} icon={dinheiro} total={"R$ 1.850"} compar={"+12"} titulo={"Faturamento Hoje"}/>
            <Cards background={'linear-gradient(to top,rgb(100,0,200),rgb(200,100,200))'} icon={taxaOcup} total={"87%"} compar={"+12"} titulo={"Taxa de Ocupação"}/>
        </div>
        <div className="conteinerAgenda">
            <div className="headerAgenda">
                <h1>Próximos Agendamentos</h1>
                <p>{"Hoje, 7 de Novembro"}</p>
            </div>
            <div className='conteinerCardsAgenda'>
                <AgendaCard horario={'18:30'} cliente={"Pedro Matos"} servico={"corte + barba"} status={'confirmado'} />
                <AgendaCard horario={'18:30'} cliente={"Pedro Matos"} servico={"corte + barba"} status={'confirmado'} />
                <AgendaCard horario={'18:30'} cliente={"Pedro Matos"} servico={"corte + barba"} status={'confirmado'} />
                <AgendaCard horario={'18:30'} cliente={"Pedro Matos"} servico={"corte + barba"} status={'confirmado'} />
                <AgendaCard horario={'18:30'} cliente={"Pedro Matos"} servico={"corte + barba"} status={'confirmado'} />
                
            </div>
        </div>
        <Cards bgColorIcon={'transparent'} icon={"https://cdn-icons-png.flaticon.com/512/8740/8740776.png"} total={"Novo Agendamento"} colorFont={"#ffffff"} backgroundColor={"linear-gradient(to top, rgba(101, 171, 212, 1), rgb(101,212,209))"} titulo={"Agende um cliente rapidamente"}/>
        <Cards bgColorIcon={'transparent'} icon={"https://cdn-icons-png.flaticon.com/512/3126/3126647.png"} colorFont={'rgb(101,212,209)'} status={null} total={"Gerenciar Clientes"}titulo={"Veja e edite informações"}/>
        <Cards bgColorIcon={'transparent'} icon={"   https://cdn-icons-png.flaticon.com/512/126/126179.png "} colorFont={'rgb(101,212,209)'} total={"Registrar Pagamento"} titulo={"Controle o fluxo de caixa"}/>
        </>
    )
}
export default App;
