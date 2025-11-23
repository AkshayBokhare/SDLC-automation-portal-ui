import { useState } from "react";
import "./AllEpicsStories.css";

const AllEpicsStories = ({ data }) => {


  const [openEpic, setOpenEpic] = useState({});
  const [openStory, setOpenStory] = useState({});

  if (!data) return <h3>No data received</h3>;

  const toggleEpic = (id) => {
    setOpenEpic((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleStory = (id) => {
    setOpenStory((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div className="page-wrapper">
        <div className="epic-container">
          <h2 className="title">Epics and Tasks</h2>

          {/* Search + Filter Row */}
          <div className="filter-row">
            <div className="filter-right">
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search tickets by title, description, or tags..."
                  className="search-input"
                />
              </div>

              <select className="status-dropdown">
                <option>All Status</option>
                <option>Backlog</option>
                <option>Selected for Development</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
          </div>

          {data.hierarchy.map((epic) => (
            <div key={epic.epic_link} className="epic-card">
              <div className="epic-header">
                <div>
                  <h3 className="epic-title">{epic.summary}</h3>

                  {epic.description?.content?.[0]?.content?.[0]?.text && (
                    <p className="epic-description">
                      {epic.description.content[0].content[0].text}
                    </p>
                  )}
                </div>

                <button
                  className="toggle-btn"
                  onClick={() => toggleEpic(epic.epic_link)}
                >
                  {openEpic[epic.epic_link] ? "−" : "+"}
                </button>
              </div>

              {openEpic[epic.epic_link] && (
                <div className="story-list">
                  {epic.stories?.length > 0 ? (
                    epic.stories.map((story) => (
                      <div key={story.key} className="story-item">
                        <div
                          className="story-header"
                          onClick={() => toggleStory(story.key)}
                        >
                          ➤ {story.summary}
                        </div>

                        {openStory[story.key] && (
                          <div className="subtask-section">
                            {story.tasks?.length > 0 ? (
                              story.tasks.map((task) => (
                                <div key={task.key} className="subtask-box">
                                  <div className="subtask-title">
                                    {task.summary}
                                  </div>
                                  <div className="subtask-status">
                                    {task.status}
                                  </div>
                                </div>
                              ))
                            ) : (
                              <p className="no-subtask">No Subtasks</p>
                            )}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="no-story">No Stories</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AllEpicsStories;
