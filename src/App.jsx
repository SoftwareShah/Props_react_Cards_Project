
import Card from "./Components/Card.jsx";

const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    datePosted: "5 weeks ago",
    posts: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://yt3.googleusercontent.com/qgSeLfJk2OKnQicVDvc_VSlSISmAmWVHYtmSTckcC_iUn7hVfpURctMAqoSz0u4xfER6rlKDBA=s900-c-k-c0x00ffffff-no-rj",
    companyName: "Microsoft",
    datePosted: "3 weeks ago",
    posts: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hour",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://thumbs.dreamstime.com/b/icons-sample-psost-setting-428651108.jpg",
    companyName: "Amazon",
    datePosted: "2 weeks ago",
    posts: "Frontend Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    companyName: "Google",
    datePosted: "1 week ago",
    posts: "Data Scientist",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgvX8imTDONumZpwWMY8-RtOBahFnKZ17oOA&s",
    companyName: "Meta",
    datePosted: "4 weeks ago",
    posts: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hour",
    location: "London, UK"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    companyName: "Netflix",
    datePosted: "6 weeks ago",
    posts: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://rabbitlogo.com/wp-content/uploads/2025/10/tesla.jpg",
    companyName: "Tesla",
    datePosted: "2 weeks ago",
    posts: "AI Researcher",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    companyName: "IBM",
    datePosted: "3 weeks ago",
    posts: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "New York, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
    companyName: "Oracle",
    datePosted: "5 weeks ago",
    posts: "Database Administrator",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$60/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfdQaV-5ojKXQR7b3gi0NNZt-xdnIywE-Xxw&s",
    companyName: "NVIDIA",
    datePosted: "1 week ago",
    posts: "Graphics Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hour",
    location: "Santa Clara, USA"
  }
];



console.log(jobOpenings);






    
  return (
    <div className="parent">

      {jobOpenings.map(function(elem,idx){
        return <div key = {idx}>
        <Card  company={elem.companyName} post ={elem.posts} brand = {elem.brandLogo} date= {elem.datePosted} pay={elem.pay} locaation={elem.location} tag1={elem.tag1} tag2={elem.tag2}  />
        </div>
      })}



        


        
      
    </div>
  );
};

export default App
