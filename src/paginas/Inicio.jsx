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
        <video 
            src="https://cdn2.steamgriddb.com/logo_thumb/1415fe9fea0fa1e45dddcff5682239a0.webm"
            autoPlay 
            loop 
            muted 
            playsInline 
            width="40%"
          />
        <a className={estilos.botaoHero} href='#'>Ver mais!</a>
      </section>
      <section className={estilos.content}>
        <div className={estilos.sobre}>
          <div className={estilos.part1}>
            <img className={estilos.imgsobre} src="https://pbs.twimg.com/media/GyicvjCWEAA0G30.jpg"></img>
          </div>
          
          
          <div className={estilos.textsobre}>
            <p className={estilos.text}>O que é o</p>
            <h1>Smash Flash 2</h1>
            <p>O Super Smash Flash 2 (SSF2) é o maior e mais popular fan-game baseado na franquia Super Smash Bros da Nintendo. Desenvolvido pela McLeodGaming, ele une a jogabilidade clássica de luta em plataforma com um elenco dos sonhos que você nunca verá em nenhum console oficial.

Disponível para jogar direto do seu navegador ou via download, o SSF2 oferece uma experiência competitiva fluida, controles personalizáveis e atualizações constantes há mais de uma década.</p>
          </div>
          
        </div>

        <div className={estilos.sobre}>
          <div className={estilos.textsobre}>
            <p className={estilos.text}>O que é o</p>
            <h1>Smash Flash 2</h1>
            <p>O Super Smash Flash 2 (SSF2) é o maior e mais popular fan-game baseado na franquia Super Smash Bros da Nintendo. Desenvolvido pela McLeodGaming, ele une a jogabilidade clássica de luta em plataforma com um elenco dos sonhos que você nunca verá em nenhum console oficial.

Disponível para jogar direto do seu navegador ou via download, o SSF2 oferece uma experiência competitiva fluida, controles personalizáveis e atualizações constantes há mais de uma década.</p>
          </div>
          <div className={estilos.part1}>
            <img className={estilos.imgsobre} src="https://pbs.twimg.com/media/GyicvjCWEAA0G30.jpg"></img>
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
        
        <div className={estilos.repre}>
          
        </div>
        
        <footer>
          
        </footer>
      </section>
    </div>
  )
}