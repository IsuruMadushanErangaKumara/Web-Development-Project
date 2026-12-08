import React from 'react';
import './About.css';

const About = () => {
  return (
     
    <div className="about-page">

      {/* ABOUT */}
      <section className="about-section reveal">
        <div className="about-img">
          <img src="salonpic.jpg" alt="Salon Interior" />
        </div>

        <div className="about-content">
          <h2>About Us</h2>
          <p>
            At <strong>Salon GLOWIN</strong>, we specialize in hair, skin, and nail care,
            delivering professional services designed to enhance your natural beauty.
            Our salon is built on quality, precision, and personalized care, ensuring
            every client receives attention tailored to their individual needs.
          </p>

          <p>
            With a skilled team and a calm, welcoming environment, we focus on modern
            techniques, hygiene, and premium products to provide consistent and
            satisfying results. Whether it’s a fresh hairstyle, healthy glowing skin,
            or perfectly finished nails, we are committed to helping you look and feel
            your best.
          </p>
        </div>
      </section>

      {/* VISION */}
      <section className="vision-section reveal">
        <div className="vision-split">
          <div className="vision-content">
            <h2>Our Vision</h2>
            <p>
              Our vision is to become a trusted beauty destination known for excellence
              in hair, skin, and nail services. We aim to create a space where clients
              feel confident, comfortable, and valued.
            </p>
            <p>
              By continuously improving our skills and staying updated with industry
              trends, we strive to deliver high-quality, customized services while
              maintaining professionalism, creativity, and care in everything we do.
            </p>
          </div>

          
        </div>
        <div className="vision-img">
            <img src="vision.jpg" alt="Salon Vision" />
          </div>
      </section>

      {/* TEAM */}
      <section className="reveal">
        <div className="team-title">
          <h2>Meet Our Experts</h2>
        </div>

        <div className="team">
          <div className="team-card">
            <img src="artist1.jpg" alt="Shenya" />
            <h3>Shenya</h3>
            <span>Master Stylist</span>
            <p>Specialist in precision cuts and modern styling with over 10 years of experience.</p>
          </div>

          <div className="team-card">
            <img src="artist2.jpg" alt="Anjali" />
            <h3>Anjali</h3>
            <span>Color Expert</span>
            <p>Renowned for creative coloring techniques and personalized shade designs.</p>
          </div>

          <div className="team-card">
            <img src="artist4.jpg" alt="Ayan" />
            <h3>Ayan</h3>
            <span>Hair Stylist</span>
            <p>Focused on advanced hair treatments for healthy, stylish results.</p>
          </div>

          <div className="team-card">
            <img src="artist3.jpg" alt="Ishini" />
            <h3>Ishini</h3>
            <span>Nail Specialist</span>
            <p>Specializes in elegant nail styling with a flawless finish.</p>
          </div>

          <div className="team-card">
            <img src="artist5.jpg" alt="Devon" />
            <h3>Devon</h3>
            <span>Skin Therapist</span>
            <p>Performs facials, cleanups, exfoliation, and skin treatments.</p>
          </div>
        </div>
      </section>

    </div>
    
  )
}

export default About