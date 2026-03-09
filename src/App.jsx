import { CustomerReviews, Footer, Hero, PopularProducts, SuperQuality, Subscribe, Services, SpecialOffer } from "./sections"
const App = () => {
  return (
    <main className="relative">

      <section className="xl:padding-l wide:padding-r padding-b">
        <Hero />
      </section>

      <section className="padding">
        <PopularProducts />
      </section>

      <section className="padding">
        <SuperQuality />
      </section>

      <section className="bg-black padding-x padding-t pb-8" >
        <Footer />
      </section>
    </main>
  );
}

export default App;