import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineering Virtual Experience</h4>
                <h5>Walmart Global Tech (Remote)</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed a novel version of a heap data structure in Java for the shipping department, designed UML class diagrams for data processors, and created database ERDs.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE (Data Science) - CGPA: 8.3</h4>
                <h5>Pranveer Singh Institute of Technology, Kanpur</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Focused on software development, data structures, algorithms, machine learning, and data-driven problem solving. Secured A grade in all Data Science courses.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (95%) & High School (97%)</h4>
                <h5>Dr. Virendra Swarup Education Centre, Kanpur</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed Intermediate (ICSE) with 95% in March 2022, and High School (ICSE) with 97% in March 2020.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
