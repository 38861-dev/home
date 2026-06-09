import styles from './Sobre.module.css'

function Sobre() {
  return (
    <div className={styles.sobre}>
      <h1>Sobre</h1>
      <button>Home</button>
      <button>Contato</button>
      <img src={HomeGif} alt="" className='{styles.gif}'/>
    </div>
  )
}

export default Sobre
