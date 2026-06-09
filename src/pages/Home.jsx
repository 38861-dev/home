import { BrowserRouter, Link } from 'react-router-dom'
import styles from './Home.module.css'
import HomeGif from '../assets/home.gif'
import Sobre from './Sobre'
import Contato from './Contato'


function Home() {
  return (
    <div className={styles.home}>
      <h1>Home</h1>
      <img src={HomeGif} alt="" className='{styles.gif}'/>
      <BrowserRouter>
       <link to="/sobre" />
         <button>Saiba +</button>
       </link>
       <link>
         <button>Contato</button>
       </link>
       </BrowserRouter>
    </div>
  )
}

export default Home
