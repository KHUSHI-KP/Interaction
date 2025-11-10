import React, { useState } from 'react';
import './AlumniTab.css';
import p1 from './images/priya.jpg';
import p2 from './images/rahul.jpg';
import p3 from './images/anjali.jpg';
import p4 from './images/suresh.jpg';
import p5 from './images/nidhi.jpg';
import p6 from './images/tarun.jpg';
import p7 from './images/emily.jpg';
import p8 from './images/amitabh.jpg';
import p9 from './images/preeti.jpg';
import p10 from './images/mohit.jpg';
import p11 from './images/ritika.jpg';
import p12 from './images/sunil.jpg';
import p13 from './images/kavya.jpg';
import p14 from './images/mona.jpg';
import p15 from './images/joseph.jpg';


const alumniData = [
  {
    id: 1,
    name: "Priya Sharma",
    jobTitle: "Software Engineer",
    company: "Google",
    location: "Bangalore",
    bio: "6 years experience. Led development of scalable web service, improving load times by 30%.",
    profileImage: p1,
    about: "Priya is a seasoned software engineer specializing in web scalability and performance.",
    achievements: ["Developed real-time chat feature", "Optimized database queries"],
    certifications: ["AWS Certified Solutions Architect", "Google Cloud Professional"]
  },
  {
    id: 2,
    name: "Rahul Patel",
    jobTitle: "Product Manager",
    company: "Microsoft",
    location: "Hyderabad",
    bio: "8 years experience. Delivered 5+ successful product launches with revenue over $3M.",
    profileImage: p2,
    about: "Rahul has led multiple product teams with a track record of success.",
    achievements: ["Launched mobile app with 1M+ downloads", "Improved user retention by 25%"],
    certifications: ["PMP Certified", "Certified Scrum Master"]
  },
  {
    id: 3,
    name: "Anjali Sen",
    jobTitle: "Consultant",
    company: "Accenture",
    location: "Chennai",
    bio: "7 years experience. Managed digital transformation projects for Fortune 500 clients.",
    profileImage: p3,
    about: "Expert in digital strategy and transformation.",
    achievements: ["Led 10+ digital projects", "Enhanced client efficiencies"],
    certifications: ["Certified Digital Transformation Expert"]
  },
  {
    id: 4,
    name: "Suresh Kumar",
    jobTitle: "Data Analyst",
    company: "TCS",
    location: "Delhi",
    bio: "5 years experience. Designed data models reducing query time by 40%.",
    profileImage: p4,
    about: "Specializes in big data and analytics.",
    achievements: ["Built automated data reporting systems"],
    certifications: ["Certified Data Scientist"]
  },
  {
    id: 5,
    name: "Nidhi Gupta",
    jobTitle: "HR Manager",
    company: "Deloitte",
    location: "Pune",
    bio: "10 years experience. Improved employee engagement scores by 22%.",
    profileImage: p5,
    about: "HR professional with expertise in organizational culture.",
    achievements: ["Implemented effective onboarding processes"],
    certifications: ["SHRM Certified"]
  },
  {
    id: 6,
    name: "Tarun Singh",
    jobTitle: "AI Engineer",
    company: "IBM",
    location: "Pune",
    bio: "6 years experience. Developed AI model that boosted predictive accuracy by 35%.",
    profileImage: p6,
    about: "Specialist in AI and machine learning.",
    achievements: ["Created AI tools for financial predictions"],
    certifications: ["Deep Learning Specialization"]
  },
  {
    id: 7,
    name: "Emily Thomas",
    jobTitle: "Financial Analyst",
    company: "EY",
    location: "Mumbai",
    bio: "9 years experience. Automated reporting processes, saving $120K annually.",
    profileImage: p7,
    about: "Experienced in financial analysis and reporting.",
    achievements: ["Automated financial models"],
    certifications: ["CFA Level 2"]
  },
  {
    id: 8,
    name: "Amitabh Joshi",
    jobTitle: "E-Commerce Specialist",
    company: "Amazon",
    location: "Bangalore",
    bio: "4 years experience. Improved conversion rates through UX optimization, increasing sales by 15%.",
    profileImage: p8,
    about: "E-commerce growth strategist.",
    achievements: ["Optimized checkout flow"],
    certifications: ["Google Ads Certified"]
  },
  {
    id: 9,
    name: "Preeti Nair",
    jobTitle: "UX Designer",
    company: "Flipkart",
    location: "Kerala",
    bio: "5 years experience. Designed mobile app interface with 1M+ user downloads.",
    profileImage: p9,
    about: "Specialist in mobile UX/UI design.",
    achievements: ["Redesigned Flipkart app interface"],
    certifications: ["Adobe Certified Expert"]
  },
  {
    id: 10,
    name: "Mohit Bansal",
    jobTitle: "Backend Developer",
    company: "Myntra",
    location: "Gurgaon",
    bio: "6 years experience. Authored optimized API reducing server costs by 25%.",
    profileImage: p10,
    about: "Backend system architect.",
    achievements: ["Built scalable APIs"],
    certifications: ["MongoDB Developer"]
  },
  {
    id: 11,
    name: "Ritika Mehta",
    jobTitle: "Cybersecurity Analyst",
    company: "Infosys",
    location: "Delhi",
    bio: "7 years experience. Led incident response team, reducing breach risk by 30%.",
    profileImage: p11,
    about: "Cybersecurity expert.",
    achievements: ["Enhanced security protocols"],
    certifications: ["CISSP"]
  },
  {
    id: 12,
    name: "Sunil Desai",
    jobTitle: "Network Engineer",
    company: "Cisco",
    location: "Hyderabad",
    bio: "8 years experience. Architected robust enterprise network for international client.",
    profileImage:p12,
    about: "Network architecture specialist.",
    achievements: ["Built large-scale networks"],
    certifications: ["CCNP"]
  },
  {
    id: 13,
    name: "Kavya Verma",
    jobTitle: "Mobile Developer",
    company: "Samsung",
    location: "Noida",
    bio: "5 years experience. Released 4 mobile apps with 500K+ users.",
    profileImage: p14,
    about: "Mobile app expert.",
    achievements: ["Developed flagship apps"],
    certifications: ["Android Developer"]
  },
  {
    id: 14,
    name: "Mona Raj",
    jobTitle: "Supply Chain Analyst",
    company: "Nestle",
    location: "Mumbai",
    bio: "6 years experience. Streamlined logistics, reducing delivery time by 20%.",
    profileImage: p15,
    about: "Supply chain management specialist.",
    achievements: ["Optimized inventory processes"],
    certifications: ["APICS Certified"]
  },
  {
    id: 15,
    name: "Joseph Mathew",
    jobTitle: "Cloud Specialist",
    company: "Azure",
    location: "Kochi",
    bio: "8 years experience. Migrated 30+ applications to cloud, reducing downtime by 50%.",
    profileImage: "https://via.placeholder.com/150",
    about: "Cloud infrastructure expert.",
    achievements: ["Led cloud migration projects"],
    certifications: ["Azure Solutions Architect"]
  },
];


const companies = [...new Set(alumniData.map(a => a.company).filter(c => c))];

function AlumniTab() {
  const [selectedCompany, setSelectedCompany] = useState('');
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [showModal, setShowModal] = useState('');
const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const filteredAlumni = selectedCompany
    ? alumniData.filter(alumni => alumni.company === selectedCompany)
    : alumniData;

  return (
    <div>
      <h2>Connect with Alumni</h2>
      <label htmlFor="companySelect" className="label">Search by company:</label>
      <select
        id="companySelect"
        value={selectedCompany}
        onChange={e => setSelectedCompany(e.target.value)}
        className="select"
      >
        <option value="">-- Show All --</option>
        {companies.map((company, idx) => (
          <option key={idx} value={company}>{company}</option>
        ))}
      </select>

      <div className="alumni-directory">
        {filteredAlumni.map(alumni => (
          <div key={alumni.id} className="alumni-card">
            <h3>{alumni.name}</h3>
            <p><b>{alumni.jobTitle || "Not specified"}</b>, {alumni.company || "Not specified"}</p>
            <p>{alumni.location || "Not specified"}</p>
            <p>{alumni.bio || "Not specified"}</p>

            <button onClick={() => {
              setSelectedAlumni(alumni);
              setShowModal('message');
            }}>Message</button>

            <button className="view-profile-btn" onClick={() => {
              setSelectedAlumni(alumni);
              setShowModal('profile');
            }}>View Profile</button>
          </div>
        ))}
      </div>

<div>
  <h2>Alumni Professional Network</h2>
  <p className="subtitle">
    Explore our vibrant alumni community—connect for career opportunities, mentorship, or collaboration.
    Tap into the collective experience, find mentors, or share your own expertise to help someone else grow.
  </p>
  {/* ...rest of your search and directory UI... */}
</div>

      {showModal && selectedAlumni && (
        <div className="modal">
          {showModal === 'message' && (
  <>
    <h3>Message {selectedAlumni.name}</h3>
    <textarea
      placeholder="Type your message here"
      value={message}
      onChange={e => setMessage(e.target.value)}
    />
    <button
      onClick={() => {
        setFeedback("Message sent successfully!");
        setTimeout(() => {
          setShowModal('');
          setFeedback('');
          setMessage('');
        }, 1500); // closes after 1.5 seconds
      }}
    >
      Send
    </button>
    <button onClick={() => { setShowModal(''); setFeedback(''); setMessage(''); }}>Close</button>
    {feedback && (
      <div style={{
        color: "green",
        marginTop: "10px",
        fontWeight: "bold",
        textAlign: "center"
      }}>
        {feedback}
      </div>
    )}
  </>
)}

          {showModal === 'profile' && (
            <>
             <img src={selectedAlumni.profileImage} alt="Profile" className="profile-image" />

              <h3>{selectedAlumni.name}</h3>
              <p><b>About:</b> {selectedAlumni.about}</p>

              <p><b>Achievements:</b></p>
              <ul>
                {selectedAlumni.achievements.map((item, i) => <li key={i}>{item}</li>)}
              </ul>

              <p><b>Certifications:</b></p>
              <ul>
                {selectedAlumni.certifications.map((item, i) => <li key={i}>{item}</li>)}
              </ul>

              <button onClick={() => setShowModal('')}>Close</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default AlumniTab;
