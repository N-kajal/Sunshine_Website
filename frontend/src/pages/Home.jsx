import "../style/home.css";
import heroImg from "../assets/kids.jpg";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="home">

      {/* ===== NAVBAR ===== */}
      <nav className="navbar">

        <div className="logo">Sunshine</div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#programs">Programs</a></li>
          <li><a href="#teachers">Teachers</a></li>
          <li><a href="#events">Events</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <button
          className="login-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

      </nav>


      {/* ===== HERO SECTION ===== */}
      <div className="hero" id="home">
        <img src={heroImg} alt="Kids" />
      </div>


      {/* ===== CARDS SECTION ===== */}
      <div className="cards">

        <div className="card yellow">
          <h3>Creative Learning</h3>
          <p>Encouraging imagination and fun learning.</p>
        </div>

        <div className="card blue">
          <h3>Physical Activity</h3>
          <p>Healthy body with active play sessions.</p>
        </div>

        <div className="card purple">
          <h3>Music & Arts</h3>
          <p>Express creativity through music and art.</p>
        </div>

        <div className="card green">
          <h3>Safe Environment</h3>
          <p>A safe and caring place for kids.</p>
        </div>

      </div>


      {/* ===== PROGRAMS ===== */}
      <section id="programs" className="info-section">

        <h2>Our Programs</h2>

        <p className="section-subtitle">
          Fun and interactive activities designed specially for young children.
        </p>

        <div className="info-grid">

          <div className="info-card">

            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
              alt="Learning"
            />

            <h3>Creative Learning</h3>

            <p>
              Children learn alphabets, numbers, storytelling and drawing
              through exciting classroom activities.
            </p>

          </div>

          <div className="info-card">

            <img
              src="https://images.unsplash.com/photo-1516627145497-ae6968895b74"
              alt="Music"
            />

            <h3>Music & Dance</h3>

            <p>
              Interactive music sessions and dance activities that help
              children improve confidence and expression.
            </p>

          </div>

          <div className="info-card">

            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
              alt="Sports"
            />

            <h3>Sports Activities</h3>

            <p>
              Outdoor games and physical activities to keep kids active,
              healthy and energetic.
            </p>

          </div>

        </div>

      </section>


      {/* ===== TEACHERS ===== */}
      <section id="teachers" className="info-section teachers-section">

        <h2>Meet Our Teachers</h2>

        <p className="section-subtitle">
          Caring and experienced teachers guiding every child with love.
        </p>

        <div className="info-grid">

          <div className="teacher-card">

            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              alt="Teacher"
            />

            <h3>Mrs. Anjali</h3>

            <p>
              Primary learning expert helping children enjoy studies through
              fun activities.
            </p>

          </div>

          <div className="teacher-card">

            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Teacher"
            />

            <h3>Mr. Rahul</h3>

            <p>
              Sports mentor encouraging healthy physical growth and teamwork.
            </p>

          </div>

          <div className="teacher-card">

            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Teacher"
            />

            <h3>Mrs. Priya</h3>

            <p>
              Music and arts teacher inspiring creativity and imagination.
            </p>

          </div>

        </div>

      </section>


      {/* ===== EVENTS ===== */}
      <section id="events" className="info-section">

        <h2>School Events</h2>

        <p className="section-subtitle">
          Memorable events that bring happiness and confidence to every child.
        </p>

        <div className="info-grid">

          <div className="info-card">

            <img
              src="https://images.unsplash.com/photo-1517164850305-99a3e65bb47e"
              alt="Annual Day"
            />

            <h3>Annual Day</h3>

            <p>
              Fun stage performances, dances and celebrations by students.
            </p>

          </div>

          <div className="info-card">

            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
              alt="Sports Day"
            />

            <h3>Sports Day</h3>

            <p>
              Exciting races, games and outdoor competitions for children.
            </p>

          </div>

          <div className="info-card">

            <img
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f"
              alt="Art"
            />

            <h3>Drawing Competition</h3>

            <p>
              Kids express creativity through colors, painting and imagination.
            </p>

          </div>

        </div>

      </section>


      {/* ===== CONTACT ===== */}
      <section id="contact" className="info-section contact-section">

        <h2>Contact Us</h2>

        <div className="contact-box">

          <h3>Sunshine Kids School</h3>

          <p>📍 Mumbai, Maharashtra</p>

          <p>📞 +91 9876543210</p>

          <p>📧 edustaffschool@gmail.com</p>

          <p>🕘 Monday - Friday | 8:00 AM - 3:00 PM</p>

        </div>

      </section>


      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <p>© 2026 EduStaff. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;