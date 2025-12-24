

import React from 'react'
import Card from './componentes/Card'
 
 const App = () => {

    const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: 45,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS App Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 70,
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Cloud Support Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: 55,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "AR/VR Software Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 80,
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "3 weeks ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 90,
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Software Engineer Intern",
    tag1: "Part-time",
    tag2: "Junior Level",
    pay: 30,
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "6 weeks ago",
    post: "Embedded Systems Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: 60,
    location: "Austin, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/uber.com",
    companyName: "Uber",
    datePosted: "8 days ago",
    post: "Mobile App Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: 65,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/airbnb.com",
    companyName: "Airbnb",
    datePosted: "2 months ago",
    post: "UI/UX Engineer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: 75,
    location: "Remote"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "10 weeks ago",
    post: "AI Research Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: 95,
    location: "Santa Clara, USA"
  }
];


   return (
        <div className="parent">
     {jobOpenings.map(function(elem,idx){
        return  <div key={idx}>
         <Card company={elem.companyName} datePosted={elem.datePosted } post={elem.post} tag1={elem.tag1} 
          tag2={elem.tag2} pay={elem.pay} location={elem.location}
         />
         </div>
     })}
  
     </div>
   )
 }
 
 export default App






 