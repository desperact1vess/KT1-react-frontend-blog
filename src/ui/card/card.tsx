import styles from './card.module.css'

type CardProps = {
  image: string
  title: string
  tags: string[]
  text: string
}

export default function Card(props: CardProps) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={props.image} alt={props.title} />
      <div>
        <h3 className={styles.title}>{props.title}</h3>
        <div className={styles.tags}>
          {props.tags.map((tag, index) =>
            index === 0
              ? <span className={styles.year} key={tag}>{tag}</span>
              : <span className={styles.tag} key={tag}>{tag}</span>
          )}
        </div>
        <p>{props.text}</p>
      </div>
    </article>
  )
}
