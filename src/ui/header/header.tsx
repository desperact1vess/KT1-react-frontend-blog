import styles from './header.module.css'
import photo from '../../assets/photo.jpg'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.text}>
        <h1>Hi, I am John,<br />Creative Technologist</h1>
        <p>
          Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
        </p>
        <button className={styles.button} type="button">Download Resume</button>
      </div>
      <img className={styles.photo} src={photo} alt="John" />
    </header>
  )
}
