import styles from './footer.module.css'
import IconLink from '../icon/icon'
import facebook from '../../assets/facebook.svg'
import instagram from '../../assets/instagram.svg'
import twitter from '../../assets/twitter.svg'
import linkedin from '../../assets/linkedin.svg'

const links = [
  { name: 'Facebook', href: 'https://facebook.com', icon: facebook },
  { name: 'Instagram', href: 'https://instagram.com', icon: instagram },
  { name: 'Twitter', href: 'https://twitter.com', icon: twitter },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: linkedin }
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {links.length > 0 ? (
        <div className={styles.row}>
          {links.map(link => (
            <IconLink key={link.name} href={link.href} icon={link.icon} name={link.name} />
          ))}
        </div>
      ) : (
        <p>No links</p>
      )}
      <p className={styles.copy}>Copyright 2026 All rights reserved</p>
    </footer>
  )
}
