import HomeHero from '../components/home/HomeHero.jsx';
import HomeStats from '../components/home/HomeStats.jsx';
import HomeBenefits from '../components/home/HomeBenefits.jsx';
import StudySteps from '../components/home/StudySteps.jsx';
import Destinations from '../components/home/Destinations.jsx';
import TrichyPlaces from '../components/home/TrichyPlaces.jsx';
import InternationalStudents from '../components/home/InternationalStudents.jsx';
import FaqSection from '../components/home/FaqSection.jsx';
import Events from '../components/home/Events.jsx';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeStats />
      <HomeBenefits />
      <StudySteps />
      <Destinations />
      <TrichyPlaces />
      <InternationalStudents />
      <FaqSection />
      <Events />
    </>
  );
}
