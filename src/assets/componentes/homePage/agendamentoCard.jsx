import './style_agendamentoCard.css'

function AgendaCard({horario,cliente,servico,status}) {
    return(
        <>
            <div className="cardAgenda">
                <div className="horario">{horario}</div>
                <div className="cliente"><h1>{cliente}</h1><br /><p>{servico}</p></div>
                <div className="status"><span>{status}</span></div>
                
            </div>
        </>
    )
}
export default AgendaCard;