import CourseCard from '../components/CourseCard';
import SectionHead from '../components/SectionHead';
import Technologies from '../components/Technologies';
import { COURSES } from '../data/content';

export default function Courses() {
  return (
    <section className="section courses" id="courses">
      <div className="container">
        <SectionHead
          eyebrow="Career-Focused Programs"
          title="Explore Our Courses"
          sub="Join our learning community and grow your skills with structured, outcome-driven programs."
        />
        <div className="course-grid">
          {COURSES.map((c) => (
            <CourseCard course={c} key={c.href} />
          ))}
        </div>
        <Technologies />
      </div>
    </section>
  );
}
