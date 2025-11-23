import React, { useEffect, useState } from "react";
import "./ReviewTickets.css";

const ReviewTickets = ({ reviewTicketData }) => {
  const [hierarchy, setHierarchy] = useState([]);
  const [selectedDraft, setSelectedDraft] = useState(null);
  const [selectedEpic, setSelectedEpic] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);
  const [drafts, setDrafts] = useState([]);



  useEffect(() => {
    if (reviewTicketData?.drafts) {
      setDrafts(reviewTicketData.drafts);
    }
  }, [reviewTicketData]);

  const currentEpic = hierarchy.find((e) => e.epic === selectedEpic);
  const currentStories = currentEpic?.stories || [];
  const currentStoryObj = currentStories.find((s) => s.story === selectedStory);
  const currentTasks = currentStoryObj?.subtasks || [];

  const handleEpicClick = (epic) => {
    setSelectedEpic(epic === selectedEpic ? null : epic);
    setSelectedStory(null);
  };

  const handleStoryClick = (story) => {
    setSelectedStory(story === selectedStory ? null : story);
  };

  // if (!reviewTicketData) {
  //     return <p>Loading drafts...</p>;
  // }

  return (
    <>
      {" "}
      <div className="tickets-container">
        {" "}
        {drafts.map((draft) => (
          <div key={draft._id} className="draft-block">
            {" "}
            <h4 className="draft-title"> {draft.draft_title}</h4>{" "}
          </div>
        ))}
        <div className="tickets-columns">
          {" "}
          {/* ----- Epics ----- */}
          <div className="ticket-column">
            {" "}
            <h3>Epics</h3>{" "}
            {hierarchy.map((item, i) => (
              <div
                key={i}
                className={`ticket-card epic-card $ {
                            selectedEpic===item.epic ? "selected" : ""
                        }

                        `}
                onClick={() => handleEpicClick(item.epic)}
              >
                {" "}
                <h4> {item.epic.fields.summary}</h4>{" "}
                <p>
                  {" "}
                  {
                    item.epic.fields.description?.content?.[0]?.content?.[0]
                      ?.text
                  }
                </p>{" "}
              </div>
            ))}
          </div>{" "}
          {/* ----- User Stories ----- */}
          <div className="ticket-column">
            {" "}
            <h3>User Stories</h3>{" "}
            {selectedEpic ? (
              currentStories.map((storyItem, j) => (
                <div
                  key={j}
                  className={`ticket-card story-card $ {
                                selectedStory===storyItem.story ? "selected" : ""
                            }

                            `}
                  onClick={() => handleStoryClick(storyItem.story)}
                >
                  {" "}
                  <h4> {storyItem.story.fields.summary}</h4>{" "}
                  <p>
                    {" "}
                    {
                      storyItem.story.fields.description?.content?.[0]
                        ?.content?.[0]?.text
                    }
                  </p>{" "}
                </div>
              ))
            ) : (
              <p className="hint-text">Select an Epic to view its stories</p>
            )}
          </div>{" "}
          {/* ----- Tasks (Subtasks) ----- */}
          <div className="ticket-column">
            {" "}
            <h3>Sub-tasks</h3>{" "}
            {selectedStory ? (
              currentTasks.map((task, k) => (
                <div key={k} className="ticket-card task-card">
                  {" "}
                  <h4> {task.fields.summary}</h4>{" "}
                  <p>
                    {" "}
                    {task.fields.description?.content?.[0]?.content?.[0]?.text}
                  </p>{" "}
                </div>
              ))
            ) : (
              <p className="hint-text">Select a Story to view its tasks</p>
            )}
          </div>{" "}
        </div>{" "}
        {/* ----- Action Buttons ----- */}
        {/* <div className="tickets-buttons">
                    <button
                        className="btn blue"
                        onClick={() => {
                            setSelectedEpic(null);
                            setSelectedStory(null);
                        }}>
                        All Epics and Stories
                    </button>

                    <div>
                        <button className="btn gray">Save as Draft</button>
                        <button className="btn primary">Lock & Send to Jira</button>
                    </div>
                </div> */}
      </div>{" "}
    </>
  );
};

export default ReviewTickets;
