import React from 'react';
import { AmaGhanaLogoFull } from '../components/logo';
import { BlackStar } from '../components/ghana/BlackStar';
import { GyeNyame, Sankofa, Adinkrahene, Dwennimmen, Funtunfunefu } from '../components/ghana/AdinkraSymbols';
import { AdinkraDivider } from '../components/ghana/AdinkraSymbols';

const AboutPage = () => {
    const teamMembers = [
        { name: 'Fosu Kwame Korletey', role: 'Project Manager' },
        { name: 'Christopher Opoku Sarkodie', role: 'UI/UX Design' },
        { name: 'Jude Kafu Kwasi Avemee', role: 'UI/UX Design' },
        { name: 'Louis Boahen', role: 'UI/UX Design' },
        { name: 'Frederick Nkansah', role: 'Frontend Development' },
        { name: 'Albert Adofo Ameyaw', role: 'Frontend Development' },
        { name: 'Emmanuel Mawuli Kofi Adetu', role: 'Frontend Development' },
        { name: 'Damian Armah Konadu Nyarko', role: 'Backend Development' },
        { name: 'Nana Kwame Addai Boateng', role: 'Backend Development' },
        { name: 'Dinko Michael Ntewini', role: 'Backend Development' }
    ];
    
    const values = [
        {
            symbol: <GyeNyame size={50} color="#006B3F" />,
            name: 'Gye Nyame',
            meaning: 'Except God',
            description: 'We believe in divine guidance and the supremacy of God in all our endeavors.'
        },
        {
            symbol: <Sankofa size={50} color="#006B3F" />,
            name: 'Sankofa',
            meaning: 'Go back and get it',
            description: 'We learn from the past to build a better future for Ghana\'s transport sector.'
        },
        {
            symbol: <Adinkrahene size={50} color="#006B3F" />,
            name: 'Adinkrahene',
            meaning: 'Leadership',
            description: 'We strive to lead innovation in Ghana\'s transport industry.'
        },
        {
            symbol: <Funtunfunefu size={50} color="#006B3F" />,
            name: 'Funtunfunefu',
            meaning: 'Unity in diversity',
            description: 'We bring together diverse operators for a unified travel experience.'
        }
    ];
    
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <div className="about-hero-content">
                        <AmaGhanaLogoFull width={250} height={250} />
                        <h1>About AMA GHANA TRANSIT</h1>
                        <p>Ghana's Intelligent Transport Aggregator</p>
                    </div>
                </div>
            </section>
            
            {/* Mission Section */}
            <section className="about-section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-content">
                            <h2>Our Mission</h2>
                            <p>
                                AMA GHANA TRANSIT is an intelligent web platform that aggregates all 
                                bus operators in Ghana—from major companies like VIP, STC, and Metro Mass 
                                to regional services—into one unified booking and information ecosystem.
                            </p>
                            <p>
                                We aim to solve the significant inefficiencies in Ghana's intercity and 
                                intracity bus transportation system, where passengers previously couldn't 
                                know which bus company is available, departure times, or fare differences 
                                without physically visiting multiple stations.
                            </p>
                        </div>
                        <div className="about-stats">
                            <div className="stat-card">
                                <BlackStar size={40} color="#FCD116" />
                                <span className="stat-number">50+</span>
                                <span className="stat-label">Bus Operators</span>
                            </div>
                            <div className="stat-card">
                                <BlackStar size={40} color="#FCD116" />
                                <span className="stat-number">200+</span>
                                <span className="stat-label">Routes</span>
                            </div>
                            <div className="stat-card">
                                <BlackStar size={40} color="#FCD116" />
                                <span className="stat-number">16</span>
                                <span className="stat-label">Regions</span>
                            </div>
                            <div className="stat-card">
                                <BlackStar size={40} color="#FCD116" />
                                <span className="stat-number">1M+</span>
                                <span className="stat-label">Travelers</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <h2>Our Values - Guided by Adinkra Wisdom</h2>
                    <AdinkraDivider symbol="adinkrahene" />
                    
                    <div className="values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="value-card">
                                <div className="value-symbol">{value.symbol}</div>
                                <h3>{value.name}</h3>
                                <p className="value-meaning">"{value.meaning}"</p>
                                <p className="value-description">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Team Section */}
            <section className="team-section">
                <div className="container">
                    <h2>Our Team - GROUP 19</h2>
                    <p className="section-subtitle">CSM 399 Capstone Project | January 2026</p>
                    
                    <AdinkraDivider symbol="funtunfunefu" />
                    
                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="team-card">
                                <div className="member-avatar">
                                    {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                                </div>
                                <h4>{member.name}</h4>
                                <p>{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Impact Section */}
            <section className="impact-section">
                <div className="container">
                    <h2>Our Impact</h2>
                    <div className="impact-grid">
                        <div className="impact-card">
                            <i className="fas fa-clock"></i>
                            <h3>Time Savings</h3>
                            <p>2-3 hours saved per trip by eliminating terminal waiting times</p>
                        </div>
                        <div className="impact-card">
                            <i className="fas fa-chart-line"></i>
                            <h3>Economic Impact</h3>
                            <p>Improved productivity through reduced missed appointments</p>
                        </div>
                        <div className="impact-card">
                            <i className="fas fa-shield-alt"></i>
                            <h3>Safety</h3>
                            <p>Verified operators reduce fraud and ensure passenger safety</p>
                        </div>
                        <div className="impact-card">
                            <i className="fas fa-graduation-cap"></i>
                            <h3>Education</h3>
                            <p>Student travel passes enable access to education across regions</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;