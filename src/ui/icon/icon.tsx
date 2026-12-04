import styles from './icon.module.css'

type IconProps = {
  href: string
  icon: string
  name: string
}

export default function IconLink(props: IconProps) {
  return (
    <a className={styles.link} href={props.href} target="_blank" rel="noreferrer">
      <img src={props.icon} alt={props.name} />
    </a>
  )
}
