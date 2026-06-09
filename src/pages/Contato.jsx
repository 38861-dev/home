import styles from './Contato.module.css'
import HomeGif from '../assets/phone-contact.gif'

function Contato() {
  return (
    <div className={styles.contato}>
      <h1>Contato</h1>
      <button>Saiba +</button>
      <button>Home</button>
      <img src={HomeGif} alt="" className='{styles.gif}'/>
    </div>
  )
}

export default Contato
