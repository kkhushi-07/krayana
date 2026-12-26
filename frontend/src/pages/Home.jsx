
import Header from '../components/layout/Header'
import Hero from '../components/layout/Hero'
import Footer from '../components/layout/Footer'
import CategorySection from '../components/product/CategorySection'
import FeaturedProducts from '../components/product/FeaturedProducts'
import OfferSection from '../components/product/OfferSection'

function Home() {
  return (
    <div className="min-h-screen bg-ice-silver">

      <Header />

      <main>
        <Hero />
        <CategorySection />
        <FeaturedProducts />
        <OfferSection />
      </main>

      <Footer />

    </div>
  )
}

export default Home
