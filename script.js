const jobs = [
  {
    id: 1,
    companyName: "TechNova Solutions",
    position: "Frontend Developer",
    location: "Dhaka",
    type: "Full-time",
    salary: "৳50,000",
    description: "Build modern React dashboards for enterprise clients.",
    status: "Not Applied",
  },
  {
    id: 2,
    companyName: "GreenTech",
    position: "Backend Developer",
    location: "Remote",
    type: "Full-time",
    salary: "৳60,000",
    description: "Develop secure Node.js APIs.",
    status: "Not Applied",
  },
  {
    id: 3,
    companyName: "EduSpark",
    position: "MERN Stack Developer",
    location: "Dhaka",
    type: "Full-time",
    salary: "৳65,000",
    description: "Create learning platforms for students.",
    status: "Not Applied",
  },
  {
    id: 4,
    companyName: "Finova Bank",
    position: "Software Engineer",
    location: "Dhaka",
    type: "Full-time",
    salary: "৳70,000",
    description: "Develop secure banking systems.",
    status: "Not Applied",
  },
  {
    id: 5,
    companyName: "ByteLab",
    position: "QA Engineer",
    location: "Khulna",
    type: "Part-time",
    salary: "৳30,000",
    description: "Perform automated testing.",
    status: "Not Applied",
  },
  {
    id: 6,
    companyName: "Creative IT",
    position: "UI/UX Designer",
    location: "Chattogram",
    type: "Contract",
    salary: "৳35,000",
    description: "Design modern mobile interfaces.",
    status: "Not Applied",
  },
  {
    id: 7,
    companyName: "SoftCloud",
    position: "DevOps Engineer",
    location: "Dhaka",
    type: "Full-time",
    salary: "৳75,000",
    description: "Manage AWS infrastructure.",
    status: "Not Applied",
  },
  {
    id: 8,
    companyName: "DataBridge Ltd.",
    position: "Data Analyst",
    location: "Remote",
    type: "Full-time",
    salary: "৳55,000",
    description: "Analyze business performance data.",
    status: "Not Applied",
  },
];

let activeTab = "All";
const jobContainer = document.getElementById("job-container");

function viewJobs() {
  jobContainer.innerHTML = "";
  const filtered =
    activeTab === "All" ? jobs : jobs.filter((job) => job.status === activeTab);

  document.getElementById("tab-jobs-count").innerText = filtered.length;
  document.getElementById("total-jobs-count").innerText = jobs.length;
  document.getElementById("total-jobs-count2").innerText = jobs.length;
  document.getElementById("interview-jobs-count").innerText = jobs.filter(
    (j) => j.status === "Interview",
  ).length;
  document.getElementById("rejected-jobs-count").innerText = jobs.filter(
    (j) => j.status === "Rejected",
  ).length;

  if (filtered.length === 0) {
    jobContainer.innerHTML = `
    <div class="col-span-full text-center py-12">
        <div class="flex justify-center">
            <img src="assets/jobs.png">
        </div>
        <h3 class="text-xl font-semibold mt-4"> No Jobs Available</h3>
        <p class="text-gray-500"> Check back soon for new job opportunities</p>
    </div>
    `;
    return;
  }

  filtered.forEach((job) => {
    const card = document.createElement("div");
    card.className = "card bg-base-100 shadow-xl";
    card.innerHTML = `
    <div class="card-body">
        <div class="flex justify-between items-center">
            <h2 class="card-title">${job.companyName}</h2>
            <button class="btn text-error rounded-full delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
        <p class="font-semibold">${job.position}</p>
        <p class="text-sm text-gray-500">${job.location}  • ${job.type}  • <span class="font-bold">${job.salary}</span></p>
        <div class="card-actions mt-4">
        <button class="btn btn-sm status-btn ${
          job.status === "Interview"
            ? "btn-success"
            : job.status === "Rejected"
              ? "btn-error"
              : "btn-default"
        }">
  ${job.status}
</button>
           
        </div>
        <p class="text-sm">${job.description}</p>
        <div class="card-actions mt-4">
            <button class="btn btn-success btn-sm interview-btn">Interview</button>
            <button class="btn btn-error btn-sm rejected-btn">Rejected</button>
        </div>
    </div>
    `;

    card.querySelector(".interview-btn").onclick = () => {
      job.status = job.status === "Interview" ? "All" : "Interview";
      viewJobs();
    };
    card.querySelector(".rejected-btn").onclick = () => {
      job.status = job.status === "Rejected" ? "All" : "Rejected";
      viewJobs();
    };
    card.querySelector(".delete-btn").onclick = () => {
      const index = jobs.findIndex((j) => j.id === job.id);
      jobs.splice(index, 1);
      viewJobs();
    };
    jobContainer.appendChild(card);
  });
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".tab")
      .forEach((t) => t.classList.remove("tab-active"));
    tab.classList.add("tab-active");
    activeTab = tab.dataset.tab;
    viewJobs();
  });
});

viewJobs();
