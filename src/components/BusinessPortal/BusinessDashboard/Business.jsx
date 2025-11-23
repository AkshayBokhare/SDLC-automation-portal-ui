import React, { useEffect, useState } from "react";
import BusinessNav from "../BusinessNav/BusinessNav";
import BusinessPromptActions from "../BusinessPromptActions/PromptActions";
import SlideBar from "../BusinessSlidBar/SlideBar";
import "./Css-Business.css";
import BusinessGTickets from "../BusinessTickets/BusinessGTickets";
import {
  displayReviewTickets,
  getAllEpicAndStory,
} from "../../../Service/BusinessService";
import AgentSwitchDialog from "../AgentSwitchDialog/AgentSwitchDialog";
import ReviewTickets from "../BusinessReviewTickets/ReviewTickets";
import RecentProjects from "../BusinessRecentProjects/RecentProjects";
import RecentTickets from "../BusinessRecentTickets/RecentTickets";
import AllEpicsStories from "../AllEpicsStories/AllEpicsStories";

const Business = () => {
  const [ticketData, setTicketData] = useState(null); // ✅ store API response
  const [activePage, setActivePage] = useState("Dashboard");
  const [reviewData, setReviewData] = useState(null);
  const [showDialog, setShowDialog] = useState(true);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [allEpicsStoriesData, setAllEpicsStoriesData] = useState(null);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    // Show the dialog only once on first render
    setShowDialog(true);
  }, []);

  const handleAgentSelect = (agentType) => {
    setSelectedAgent(agentType);
    setShowDialog(false);
  };

 const handleMenuSelect = async (menu) => {
   setActivePage(menu);

   // ⭐ Loader Start
   setLoading(true);

   if (menu === "Review") {
     try {
       const res = await displayReviewTickets();
       setReviewData(res.data);
     } catch (err) {
       console.error("Error fetching drafts:", err);
     } finally {
       setLoading(false); // ⭐ Loader Stop
     }
     return;
   }

   // ⭐ Load All Epics & Stories
   if (menu === "All Epics & Stories") {
     try {
       const res = await getAllEpicAndStory();
       setAllEpicsStoriesData(res.data);
     } catch (err) {
       console.error("Error fetching All Epics & Stories:", err);
     } finally {
       setLoading(false); // ⭐ Loader Stop
     }
     return;
   }

   // Default (Dashboard)
   setLoading(false);
 };


  return (
    <>
      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
      <BusinessNav />
      <div className="business-component">
        <SlideBar active={activePage} onMenuSelect={handleMenuSelect} />
        <div className="business-content">
          {activePage === "Dashboard" && (
            <>
              <BusinessPromptActions
                setTicketData={setTicketData}
                selectedAgent={selectedAgent}
              />

              {showDialog && (
                <AgentSwitchDialog
                  onSelectAgent={handleAgentSelect}
                  onClose={() => setShowDialog(false)}
                />
              )}

              {/* <BusinessGTickets ticketData={ticketData} /> */}
              <BusinessGTickets ticketData={ticketData} />

              <RecentTickets></RecentTickets>
            </>
          )}

          {activePage === "Review" && (
            <ReviewTickets
              ticketData={ticketData}
              reviewTicketData={reviewData}
            />
          )}

          {activePage === "All Epics & Stories" && (
            <AllEpicsStories data={allEpicsStoriesData} />
          )}
        </div>
      </div>
    </>
  );
};

export default Business;
