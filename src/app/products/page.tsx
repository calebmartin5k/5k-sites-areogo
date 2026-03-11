import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';
import ProductsList from '../../components/ProductsList';
import ProblemSolver from '../../components/ProblemSolver';
import Testimonials from '../../components/Testimonials';

export const metadata = {
  title: 'Load Moving Products & Equipment | AeroGo, Inc.',
  description: 'The AeroGo family of products include rigging systems, vehicles, transfer carts, power drives, air casters and custom load movement systems',
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <PageHero 
          subtitle="AeroGo Products" 
          title="Family of Products" 
        />
        <ProductsList />
        <div className="border-t border-white/10 mt-12">
          <ProblemSolver />
        </div>
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
