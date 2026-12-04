import Card from '../ui/card/card'
import Footer from '../ui/footer/footer'
import { works } from '../works'

export default function WorksPage() {
  return (
    <>
      <section className="page">
        <h1>Work</h1>
        {works.length > 0 ? (
          works.map(work => (
            <Card
              key={work.id}
              image={work.image}
              title={work.title}
              tags={work.tags}
              text={work.text}
            />
          ))
        ) : (
          <p>No works yet</p>
        )}
      </section>
      <Footer />
    </>
  )
}
