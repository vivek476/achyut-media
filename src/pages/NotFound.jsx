import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
export default function NotFound() {
  return (
    <section className="section not-found">
      <Seo path="/404" title="Page not found | Achyut Media" description="The page you are looking for could not be found." />
      <div className="container text-center">
        <h1>Page not found</h1>
        <p>This page does not exist. Go back home or see our work.</p>
        <div className="hero-actions center">
          <Link to="/" className="btn-x btn-navy">Back to Home</Link>
          <Link to="/portfolio" className="btn-x btn-outline-navy">View Portfolio</Link>
        </div>
      </div>
    </section>
  )
}
