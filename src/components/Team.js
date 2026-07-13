import React from "react";
import "./Team.css";

import m1 from "../assests/images/member1.png";
import m2 from "../assests/images/member2.png";
import m3 from "../assests/images/member3.png";

// Team data structure for clean rendering
const teamMembers = [
    {
        id: 1,
        image: m1,
        name: "Chloe Fizz",
        role: "Chief Bubble Officer / Founder"
    },
    {
        id: 2,
        image: m2,
        name: "Julian Float",
        role: "Lead Fluid Architect"
    },
    {
        id: 3,
        image: m3,
        name: "Amara Pop",
        role: "Head of Spherical Design"
    }
];

function Team() {
    return (
        <section className="team">
            <h2>The Bubble Team</h2>
            <div className="team-container">
                {teamMembers.map((member) => (
                    <div key={member.id} className="team-member-card">
                        <img src={member.image} alt={member.name} />
                        <h3 className="member-name">{member.name}</h3>
                        <p className="member-role">{member.role}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Team;