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
      <section className={estilos.content}>
        <div className={estilos.sobre}>
          
          <img className={estilos.imgsobre} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0u_1fJyty7iuzEpambE971gc2PhTztn_B0yVo_8V0uFZJcUtfNm7lyfU-&s=10"></img>
          <div className={estilos.textsobre}>
            <p className={estilos.text}>O que é o</p>
            <h1>Smash Flash 2</h1>
            <p>O Super Smash Flash 2 (SSF2) é o maior e mais popular fan-game baseado na franquia Super Smash Bros da Nintendo. Desenvolvido pela McLeodGaming, ele une a jogabilidade clássica de luta em plataforma com um elenco dos sonhos que você nunca verá em nenhum console oficial.

Disponível para jogar direto do seu navegador ou via download, o SSF2 oferece uma experiência competitiva fluida, controles personalizáveis e atualizações constantes há mais de uma década.</p>
          </div>
          
        </div>

        <div className={estilos.repre}>

        </div>

        <div className={estilos.evento}>
          <p className={estilos.text}>O que é o</p>
          <h1>Smash Flash 2</h1>
          <div className={estilos.cartdiv}>
            <div className={estilos.cartazes}>
              <img src="/src/assets/rayman.jpg" className={estilos.imgcart}></img>
              <p className={estilos.pcart}>RAYMAN</p>
            </div>
            <div className={estilos.cartazes}>
              
            </div>
            <div className={estilos.cartazes}>
              
            </div>
          </div>
        </div>
        
      </section>
    </div>
  )
}