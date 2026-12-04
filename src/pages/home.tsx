import Header from '../ui/header/header'
import Card from '../ui/card/card'
import Footer from '../ui/footer/footer'
import Post from '../ui/post/post'
import { works } from '../works'

const posts = [
  { id: 1, title: 'Making a design system from scratch', date: '12 Feb 2020', tags: 'Design, Pattern' },
  { id: 2, title: 'Creating pixel perfect icons in Figma', date: '12 Feb 2020', tags: 'Figma, Icon Design' }
]

export default function HomePage() {
  const featured = works.filter(work => work.featured)

  return (
    <>
      <Header />
      <section className="posts">
        <h2>Recent posts</h2>
        {posts.length > 0 ? (
          <div className="row">
            {posts.map(post => (
              <Post key={post.id} title={post.title} date={post.date} tags={post.tags} />
            ))}
          </div>
        ) : (
          <p>No posts yet</p>
        )}
      </section>
      <section className="page">
        <h2>Featured works</h2>
        {featured.length > 0 ? (
          featured.map(work => (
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
