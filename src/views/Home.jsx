import { HeaderComponent } from '../components/HeaderComponent';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { AcademicSection } from '../components/AcademicSection';
import { CoursesSection } from '../components/CoursesSection';
import { PracticeAreasSection } from '../components/PracticeAreasSection';
import { ScheduleSection } from '../components/ScheduleSection';
import { LocationSection } from '../components/LocationSection';
import { ContactSection } from '../components/ContactSection';
import { FooterComponent } from '../components/FooterComponent';

function Home() {
  return (
    <div>
      <HeaderComponent />
      <HeroSection />
      <AboutSection />
      <AcademicSection />
      <CoursesSection />
      <PracticeAreasSection />
      <ScheduleSection />
      <LocationSection />
      <ContactSection />
      <FooterComponent />
    </div>
  );
}

export default Home;
