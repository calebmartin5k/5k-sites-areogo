import Header from '../../components/Header';
import PageHero from '../../components/PageHero';
import WeightIntro from '../../components/WeightIntro';
import ContactProblemSolver from '../../components/ContactProblemSolver';
import WeightCaseStudies from '../../components/WeightCaseStudies';
import SingleTestimonial from '../../components/SingleTestimonial';
import Footer from '../../components/Footer';

export default function Weight500To5000Lbs() {
  return (
    <div className="min-h-screen bg-bg-dark text-text-main font-sans selection:bg-brand-orange selection:text-white">
      <Header />
      <main>
        <PageHero 
          title="500-5,000 lbs." 
          subtitle="WEIGHT / .22 - 2.26 MT" 
        />
        <WeightIntro />
        <ContactProblemSolver />
        <WeightCaseStudies />
        <SingleTestimonial 
          quote="We move extremely heavy transformers to various locations in the factory. Rail systems were not practical. AeroGo’s product was an OEM option from seller of original equipment. AeroGo also provided valuable training in operations and service of all major parts."
        />
      </main>
      <Footer />
    </div>
  );
}
