import './style_cards.css'


function Card ({icon,compar,total,titulo,backgroundColor,colorFont,background,bgColorIcon}){
    return (
        <div className={'conteinerCards'} style={{backgroundImage:  backgroundColor,color: colorFont}}>
            <div className='icon' style={{backgroundImage: background,backgroundColor: bgColorIcon}}><img src={icon} /></div>
             {compar && (         
            <div className='comparativo'>
                <p style={{fontSize:'3vw'}}>{compar}</p>
            </div>)
                } 
            <div className='total' style={{color: colorFont}}>
                <h1 style={{fontSize:'8vw'}}>{total}</h1>
            </div>
            <div className='titulo' style={{color: colorFont}}>{titulo} </div>
        </div>
    )
}
export default Card;