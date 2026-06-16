import estilos from './Inicio.module.css'

export function Inicio(){
  return(
    <div>
      <header>
        <div className={estilos.logo}>

        </div>
        <div className={estilos.navorg}>
          <a href="#" className={estilos.nav}>
            <h1>Inicio</h1>
          </a>
          <a href="#" className={estilos.nav_black}>
            <h1>Sobre</h1>
          </a>
          <a href="#" className={estilos.nav_black}>
            <h1>Evento</h1>
          </a>
          <a href="#" className={estilos.botao}>
            <h1>Jogar agora</h1>
          </a>
        </div>
      </header>
      <section className={estilos.hero}>
        <img src="https://static.wikia.nocookie.net/mcleodgaming/images/3/3f/SSF2_third_logo.png/revision/latest?cb=20150213094041"></img>
        <h2>Ver mais!</h2>
      </section>
    </div>
  )
}