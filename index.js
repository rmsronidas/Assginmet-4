const tabs = document.querySelectorAll(".tab");
const jobcontainer = document.getElementById("jobcontainer");

const totalCountEl = document.getElementById("ttlcnt");
const tabCountEl = document.getElementById("tabCount");
const emptyStateEl = document.getElementById("emptystate");
const interviewCountEl = document.getElementById("interviewcnt");
const rejectedCountEl = document.getElementById("rejcont");

function getActiveTab(){

  return document.querySelector(".tab.active")?.dataset.tab || "all";
}
// active tab a job card er status match korle show korbe naile hide kore dibe
function updatecounts(){
  const all =document.querySelectorAll(".job-card").length;
  
  const interview=document.querySelectorAll('.job-card[data-status="interview"]').length;
  const rejected= document.querySelectorAll('.job-card[data-status="rejected"]').length;

  ttlcnt.textContent=all;
  interviewcnt.textContent=interview;

  rejcont.textContent= rejected;
  const activeTab = getActiveTab();

  if (activeTab==="all") tabCount.textContent=`${all} jobs`;
    if (activeTab==="interview") tabCount.textContent= `${interview} jobs`;
    if (activeTab==="rejected") tabCount.textContent=`${rejected} jobs`;
}

// active tab a job card er status match korle show korbe naile hide kore dibe
function aply_filter() {

  const activeTab=getActiveTab();

     const cards=document.querySelectorAll(".job-card");
  let vis=0;

  cards.forEach((card) => {

    const status = card.dataset.status; 
  const show =
    activeTab==="all" ||
      (activeTab==="interview" && status==="interview") ||
      (activeTab ==="rejected" && status==="rejected");
    card.style.display =show ? "block":"none";
    if (show)vis++;
  });
  emptystate.classList.toggle("hidden", vis !== 0);
}

// job card er status update korar function interview, rejected, not applied
function Set_status(card, status){

  card.dataset.status=status;

  const statusEl=card.querySelector(".status");
   const interviewButton=card.querySelector(".inter_btn");

   const rejectedButton=card.querySelector(".rej_btn");

  interviewButton.classList.remove("active");
    rejectedButton.classList.remove("active");
   statusEl.classList.remove("interview","rejected");

  if(status==="interview"){
    interviewButton.classList.add("active");
   statusEl.textContent="INTERVIEW";
  statusEl.classList.add("interview");
  }else if(status==="rejected"){

    rejectedButton.classList.add("active");
 statusEl.textContent = "REJECTED";
    statusEl.classList.add("rejected");
  } else{

    statusEl.textContent = "Not applied";
  }
}
// tab a click korle active class add hobe and filter update hobe
tabs.forEach((tab)=>{
  tab.addEventListener("click", () => {
  tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  aply_filter();

    updatecounts();
  });
});

// job card er vitore click korle delete, interview, rejected button er kaj korbe
jobcontainer.addEventListener("click",(e)=>{

  const card=e.target.closest(".job-card");

    if (!card) return;
  
  if (e.target.closest(".icon-delete")) {
    card.remove();
    aply_filter();
    updatecounts();
    return;
  }

  if (e.target.classList.contains("inter_btn")) {
     const isAlready = card.dataset.status === "interview";
    Set_status(card, isAlready ? "" : "interview"); 
    aply_filter();
    updatecounts();
    return;
  }

  if (e.target.classList.contains("rej_btn")) {
    const isAlready = card.dataset.status === "rejected";

    Set_status(card, isAlready ? "" : "rejected"); 
    aply_filter();

    updatecounts();
    return;
  }
});
aply_filter();
updatecounts();