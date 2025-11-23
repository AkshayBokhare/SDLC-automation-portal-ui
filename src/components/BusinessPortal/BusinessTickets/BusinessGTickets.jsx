import React, { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from "@mui/material";
import { FaTrashAlt } from "react-icons/fa";
import { LiaPenSolid } from "react-icons/lia";
import { FiSave } from "react-icons/fi";
import "./BusinessGTickets.css";
import AlertDialogSlide from "./AlertDialogSlide";
import { createEpics, SaveDraft } from "../../../Service/BusinessService";
import UpdateCardUtility from "../ShareUtility/UpdateCardUtility";


function BusinessGTickets({ ticketData }) {
  const [hierarchy, setHierarchy] = useState([]);
  const [selectedEpic, setSelectedEpic] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogMessage, setDialogMessage] = useState("");
  const [epicParentKey, setEpicParentKey] = useState("");

  const [selectedEpics, setSelectedEpics] = useState([]);
  const [selectedStories, setSelectedStories] = useState([]);
  const [createdStoryKeys, setCreatedStoryKeys] = useState([]);

  const [selectedSubTasks, setSelectedSubTasks] = useState([]);
  const [storyParentKey, setStoryParentKey] = useState(""); // store created story key
  const [openTitleDialog, setOpenTitleDialog] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [selected, setSelected] = useState({
    epic: false,
    story: false,
    subtask: false,
  });
  const [loading, setLoading] = useState(false);
  const [openUpdateCard, setOpenUpdateCard] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [originalTicketId, setOriginalTicketId] = useState(null);
  const [originalTicketKey, setOriginalTicketKey] = useState(null);
  const [selectedEpicIndex, setSelectedEpicIndex] = useState(null);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(null);
  const [selectedSubTaskIndex, setSelectedSubTaskIndex] = useState(null);
  const [editType, setEditType] = useState(null); // 'Epic', 'Story', or 'Sub-task'


  const openTitleDialogBox = () => {
    setOpenTitleDialog(true);
  };
  const closeTtileDIalogBox = () => setOpenTitleDialog(false);

  useEffect(() => {
    if (ticketData?.hierarchy) {
      setHierarchy(ticketData.hierarchy);
    }
  }, [ticketData]);

  const handleEpicClick = (epic, index) => {
    // Use index as identifier since epics may not have IDs
    const epicIdentifier = epic.id || `epic-${index}`;
    const isCurrentlySelected = index === selectedEpic;
    
    setSelectedEpic(isCurrentlySelected ? null : index);
    setSelectedStory(null);
    
    // Also check/uncheck the checkbox
    if (!isCurrentlySelected) {
      setSelectedEpics((prev) => {
        if (!prev.includes(epicIdentifier)) {
          return [...prev, epicIdentifier];
        }
        return prev;
      });
    }
  };

  const handleStoryClick = (story, storyIndex, epicIndex) => {
    const isCurrentlySelected = story === selectedStory;
    setSelectedStory(isCurrentlySelected ? null : story);
    
    // Also check/uncheck the checkbox using identifier (ID or index-based)
    if (!isCurrentlySelected) {
      const storyIdentifier = story.id || `story-${epicIndex}-${storyIndex}`;
      setSelectedStories((prev) => {
        if (!prev.includes(storyIdentifier)) {
          return [...prev, storyIdentifier];
        }
        return prev;
      });
    }
  };

  const handleEdit = (type, item, index, parentIndex = null) => {
    setEditType(type);
    setSelectedTicket(item); // store clicked item object
    // Store original ID and key separately to ensure we can match it later
    setOriginalTicketId(item?.id || null);
    setOriginalTicketKey(item?.key || null);
    
    if (type === "Epic") {
      // Store the index as a fallback if ID/key are not available
      setSelectedEpicIndex(index !== undefined ? index : null);
      setSelectedStoryIndex(null);
      setSelectedSubTaskIndex(null);
    } else if (type === "Story") {
      setSelectedEpicIndex(parentIndex !== undefined && parentIndex !== null ? parentIndex : null);
      setSelectedStoryIndex(index !== undefined ? index : null);
      setSelectedSubTaskIndex(null);
    } else if (type === "Task" || type === "Sub-task") {
      setSelectedEpicIndex(parentIndex?.epicIndex !== undefined ? parentIndex.epicIndex : null);
      setSelectedStoryIndex(parentIndex?.storyIndex !== undefined ? parentIndex.storyIndex : null);
      setSelectedSubTaskIndex(index !== undefined ? index : null);
    }
    
    console.log("handleEdit", type, item, "index:", index, "parentIndex:", parentIndex);
    setOpenUpdateCard(true); // open popup
  };

  const handleDelete = (type, item) => {
    if (window.confirm(`Delete this ${type}?`)) {
      alert(`${type} deleted: ${item.fields.summary}`);
    }
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

const handleTicketUpdate = (updatedTicket) => {
  // Use stored original ID/key, or fallback to updatedTicket's ID/key, or use index
  const ticketIdToUpdate = originalTicketId || selectedTicket?.id || updatedTicket?.id;
  const ticketKeyToUpdate = originalTicketKey || selectedTicket?.key || updatedTicket?.key;
  
  setHierarchy((prev) => {
    const newHierarchy = [...prev];
    
    if (editType === "Epic") {
      // Update Epic
      if (selectedEpicIndex !== null && newHierarchy[selectedEpicIndex]) {
        const originalEpic = newHierarchy[selectedEpicIndex].epic;
        const preservedTicket = {
          ...updatedTicket,
          id: updatedTicket.id || originalEpic?.id,
          key: updatedTicket.key || originalEpic?.key,
        };
        newHierarchy[selectedEpicIndex] = {
          ...newHierarchy[selectedEpicIndex],
          epic: preservedTicket,
        };
      } else {
        // Try to match by ID/key
        const epicIndex = newHierarchy.findIndex((item) => {
          const matchesById = ticketIdToUpdate && item.epic.id === ticketIdToUpdate;
          const matchesByKey = ticketKeyToUpdate && item.epic.key === ticketKeyToUpdate;
          return matchesById || matchesByKey;
        });
        if (epicIndex !== -1) {
          const originalEpic = newHierarchy[epicIndex].epic;
          const preservedTicket = {
            ...updatedTicket,
            id: updatedTicket.id || originalEpic?.id,
            key: updatedTicket.key || originalEpic?.key,
          };
          newHierarchy[epicIndex] = {
            ...newHierarchy[epicIndex],
            epic: preservedTicket,
          };
        }
      }
    } else if (editType === "Story") {
      // Update Story
      if (selectedEpicIndex !== null && selectedStoryIndex !== null && 
          newHierarchy[selectedEpicIndex]?.stories?.[selectedStoryIndex]) {
        const originalStory = newHierarchy[selectedEpicIndex].stories[selectedStoryIndex].story;
        const preservedTicket = {
          ...updatedTicket,
          id: updatedTicket.id || originalStory?.id,
          key: updatedTicket.key || originalStory?.key,
        };
        newHierarchy[selectedEpicIndex].stories[selectedStoryIndex] = {
          ...newHierarchy[selectedEpicIndex].stories[selectedStoryIndex],
          story: preservedTicket,
        };
      } else {
        // Try to find by ID/key
        for (let epicIdx = 0; epicIdx < newHierarchy.length; epicIdx++) {
          const storyIdx = newHierarchy[epicIdx].stories?.findIndex((storyItem) => {
            const matchesById = ticketIdToUpdate && storyItem.story.id === ticketIdToUpdate;
            const matchesByKey = ticketKeyToUpdate && storyItem.story.key === ticketKeyToUpdate;
            return matchesById || matchesByKey;
          });
          if (storyIdx !== -1) {
            const originalStory = newHierarchy[epicIdx].stories[storyIdx].story;
            const preservedTicket = {
              ...updatedTicket,
              id: updatedTicket.id || originalStory?.id,
              key: updatedTicket.key || originalStory?.key,
            };
            newHierarchy[epicIdx].stories[storyIdx] = {
              ...newHierarchy[epicIdx].stories[storyIdx],
              story: preservedTicket,
            };
            break;
          }
        }
      }
    } else if (editType === "Task" || editType === "Sub-task") {
      // Update Sub-task
      if (selectedEpicIndex !== null && selectedStoryIndex !== null && selectedSubTaskIndex !== null &&
          newHierarchy[selectedEpicIndex]?.stories?.[selectedStoryIndex]?.subtasks?.[selectedSubTaskIndex]) {
        const originalSubTask = newHierarchy[selectedEpicIndex].stories[selectedStoryIndex].subtasks[selectedSubTaskIndex];
        const preservedTicket = {
          ...updatedTicket,
          id: updatedTicket.id || originalSubTask?.id,
          key: updatedTicket.key || originalSubTask?.key,
        };
        newHierarchy[selectedEpicIndex].stories[selectedStoryIndex].subtasks[selectedSubTaskIndex] = preservedTicket;
      } else {
        // Try to find by ID/key
        for (let epicIdx = 0; epicIdx < newHierarchy.length; epicIdx++) {
          for (let storyIdx = 0; storyIdx < (newHierarchy[epicIdx].stories?.length || 0); storyIdx++) {
            const subTaskIdx = newHierarchy[epicIdx].stories[storyIdx].subtasks?.findIndex((subTask) => {
              const matchesById = ticketIdToUpdate && subTask.id === ticketIdToUpdate;
              const matchesByKey = ticketKeyToUpdate && subTask.key === ticketKeyToUpdate;
              return matchesById || matchesByKey;
            });
            if (subTaskIdx !== -1) {
              const originalSubTask = newHierarchy[epicIdx].stories[storyIdx].subtasks[subTaskIdx];
              const preservedTicket = {
                ...updatedTicket,
                id: updatedTicket.id || originalSubTask?.id,
                key: updatedTicket.key || originalSubTask?.key,
              };
              newHierarchy[epicIdx].stories[storyIdx].subtasks[subTaskIdx] = preservedTicket;
              return newHierarchy;
            }
          }
        }
      }
    }
    
    return newHierarchy;
  });

  // Clear all related state
  setSelectedTicket(null);
  setOriginalTicketId(null);
  setOriginalTicketKey(null);
  setSelectedEpicIndex(null);
  setSelectedStoryIndex(null);
  setSelectedSubTaskIndex(null);
  setEditType(null);
  setOpenUpdateCard(false);
};





  const onCreateEpicsBulk = async () => {
    if (selectedEpics.length === 0) return;
    setLoading(true); // <-- START LOADER
   const issueUpdates = selectedEpics.map((epicIdentifier) => {
     // Handle both ID-based and index-based identifiers
     let epicData;
     if (epicIdentifier.startsWith('epic-')) {
       // Index-based identifier (epic-0, epic-1, etc.)
       const index = parseInt(epicIdentifier.replace('epic-', ''), 10);
       epicData = hierarchy[index]?.epic;
     } else {
       // ID-based identifier
       const found = hierarchy.find((e) => e.epic.id === epicIdentifier);
       epicData = found?.epic;
     }
     
     if (!epicData) {
       console.error(`Epic not found for identifier: ${epicIdentifier}`);
       return null;
     }

     return {
       fields: {
         project: { key: epicData.fields.project.key },
         issuetype: { name: "Epic" },
         summary: epicData.fields.summary,
         description: epicData.fields.description,
         labels: epicData.fields.labels || [],
         customfield_10059: epicData.fields.customfield_10059 || null,
         duedate: epicData.fields.duedate || null,
         priority: { name: epicData.fields.priority?.name || "Medium" },
         assignee: { id: epicData.fields.assignee?.id || "" },
         components: epicData.fields.components || [],
         customfield_10092: epicData.fields.customfield_10092 || "",
       },
     };
   }).filter(Boolean); // Filter out null values

    const payload = { issueUpdates };

    try {
      const response = await createEpics(payload);
      // ⭐ Save EPIC key here
      const createdEpicKeys = response.data.created_issues.map((i) => i.key);

      setEpicParentKey(createdEpicKeys[0]); // <-- THIS FIXES YOUR PROBLEM
      setDialogTitle(`Created ${response.data.created_issues.length} Epics`);
      setDialogMessage("Bulk creation completed.");
      setOpenDialog(true);
    } catch (error) {
      console.error(" Bulk Epic Error:", error);
    } finally {
      setLoading(false); // <-- STOP LOADER
    }
  };

  const onCreateStoriesBulk = async () => {
    if (selectedStories.length === 0) return;
    setLoading(true);
    const issueUpdates = selectedStories.map((storyIdentifier) => {
      // Handle both ID-based and index-based identifiers
      let storyData;
      if (storyIdentifier.startsWith('story-')) {
        // Index-based identifier (story-0-0, story-0-1, etc.)
        const parts = storyIdentifier.replace('story-', '').split('-');
        const epicIndex = parseInt(parts[0], 10);
        const storyIndex = parseInt(parts[1], 10);
        storyData = hierarchy[epicIndex]?.stories?.[storyIndex]?.story?.fields;
      } else {
        // ID-based identifier - find the story
        for (let epicIdx = 0; epicIdx < hierarchy.length; epicIdx++) {
          const storyItem = hierarchy[epicIdx].stories?.find((s) => s.story.id === storyIdentifier);
          if (storyItem) {
            storyData = storyItem.story.fields;
            break;
          }
        }
      }
      
      if (!storyData) {
        console.error(`Story not found for identifier: ${storyIdentifier}`);
        return null;
      }

      return {
        fields: {
          project: { key: storyData.project.key },
          issuetype: { name: "Story" },
          summary: storyData.summary,
          description: storyData.description,
          labels: storyData.labels || [],
          duedate: storyData.duedate || null,
          priority: storyData.priority,
          assignee: storyData.assignee,
          components: storyData.components || [],
          customfield_10092: storyData.customfield_10092 || [],
          parent: {
            key: epicParentKey || storyData.parent?.key || "",
          },
        },
      };
    }).filter(Boolean); // Filter out null values

    const payload = { issueUpdates };

    try {
      const response = await createEpics(payload);
      const createdEpicKeys = response.data.created_issues.map((e) => e.key);
      if (createdEpicKeys.length === 1) {
        setEpicParentKey(createdEpicKeys[0]);
      }

      const created = response.data.created_issues.map((i) => i.key);
      setCreatedStoryKeys(created); // <-- SAVE CREATED STORY KEYS HERE
      if (created.length === 1) {
        setStoryParentKey(created[0]); // ⭐ This parent will be used for subtasks
      }

      setDialogTitle(`Created ${response.data.created_issues.length} Stories`);
      setDialogMessage("Bulk story creation completed.");
      setOpenDialog(true);
    } catch (error) {
      console.error(" Bulk Story Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const onCreateSubTasksBulk = async () => {
    setLoading(true);
    if (selectedSubTasks.length === 0) return;

    const issueUpdates = selectedSubTasks.map((subtaskIdentifier) => {
      // Handle both ID-based and index-based identifiers
      let taskData;
      if (subtaskIdentifier.startsWith('subtask-')) {
        // Index-based identifier (subtask-0-0-0, subtask-0-0-1, etc.)
        const parts = subtaskIdentifier.replace('subtask-', '').split('-');
        const epicIndex = parseInt(parts[0], 10);
        const storyIndex = parseInt(parts[1], 10);
        const subtaskIndex = parseInt(parts[2], 10);
        taskData = hierarchy[epicIndex]?.stories?.[storyIndex]?.subtasks?.[subtaskIndex]?.fields;
      } else {
        // ID-based identifier - find the subtask
        for (let epicIdx = 0; epicIdx < hierarchy.length; epicIdx++) {
          for (let storyIdx = 0; storyIdx < (hierarchy[epicIdx].stories?.length || 0); storyIdx++) {
            const subtaskItem = hierarchy[epicIdx].stories[storyIdx].subtasks?.find((st) => st.id === subtaskIdentifier);
            if (subtaskItem) {
              taskData = subtaskItem.fields;
              break;
            }
          }
          if (taskData) break;
        }
      }
      
      if (!taskData) {
        console.error(`Subtask not found for identifier: ${subtaskIdentifier}`);
        return null;
      }

      return {
        fields: {
          project: { key: taskData.project.key },
          issuetype: { name: "Sub-task" }, // ⭐ Hardcoded per Jira requirement
          summary: taskData.summary,
          description: taskData.description,
          labels: taskData.labels || [],
          duedate: taskData.duedate || null,
          priority: taskData.priority,
          assignee: taskData.assignee,
          components: taskData.components || [],
          customfield_10092: taskData.customfield_10092 || [],

          // ⭐ IMPORTANT: Parent Story Key
          parent: {
            key: storyParentKey || taskData.parent?.key || "",
          },
        },
      };
    }).filter(Boolean); // Filter out null values

    const payload = { issueUpdates };

    try {
      const response = await createEpics(payload);

      const createdSubTaskKeys = response.data.created_issues.map((i) => i.key);

      setDialogTitle(`Created ${createdSubTaskKeys.length} Sub-Tasks`);
      setDialogMessage("Bulk Sub-task creation completed.");
      setOpenDialog(true);
    } catch (error) {
      console.error("Bulk Sub-task Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    if (!draftTitle) {
      alert("Please enter a draft title");
      return;
    }
    setLoading(true);
    const finalPayload = {
      draft_title: draftTitle,
      hierarchy: [],
    };

    (ticketData?.hierarchy || []).forEach((epicItem) => {
      const epicPayload = {};

      // ====== EPIC BLOCK (only if checkbox selected) ======
      if (selected.epic) {
        epicPayload.epic = epicItem.epic;
      }

      // ====== STORIES BLOCK (only if checkbox selected) ======
      let storiesArray = [];

      if (selected.story && epicItem.stories?.length > 0) {
        storiesArray = epicItem.stories.map((storyItem) => {
          const storyObj = {};

          if (selected.story) {
            storyObj.story = storyItem.story;
          }

          // ====== SUBTASK BLOCK (only if checkbox selected) ======
          if (selected.subtask && storyItem.subtasks?.length > 0) {
            storyObj.subtasks = storyItem.subtasks;
          } else {
            storyObj.subtasks = [];
          }

          return storyObj;
        });
      }

      const combined = {
        ...(selected.epic ? { epic: epicPayload.epic } : {}),
        ...(selected.story ? { stories: storiesArray } : {}),
      };

      finalPayload.hierarchy.push(combined);
    });

    SaveDraft(finalPayload)
      .then((res) => {
        const message = res?.data?.message || "No message";
        const title = res?.data?.draft_title || "No Title";

        // Close draft input dialog
        setOpenTitleDialog(false);

        // Set dialog data
        setDialogTitle(`${title}`);
        setDialogMessage(message);

        // Open AlertDialogSlide
        setOpenDialog(true);
      })
      .catch((err) => {
        console.error("Error saving draft:", err);
        setDialogTitle("Error");
        setDialogMessage("Failed to save draft. Please try again.");
        setOpenDialog(true);
      })
      .finally(() => {
        setLoading(false);
      });
  };



  // Find current epic by index (selectedEpic is now the index)
  const currentEpic = selectedEpic !== null && selectedEpic !== undefined 
    ? hierarchy[selectedEpic] 
    : null;
  const currentStories = currentEpic?.stories || [];
  const currentStoryObj = currentStories.find((s) => s.story === selectedStory);
  const currentTasks = currentStoryObj?.subtasks || [];

  return (
    <>
      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
      <div className="tickets-container">
        <div className="tickets-columns">
          {/* ----- Epics ----- */}
          <div className="ticket-column">
            <div className="column-header">
              <h3>Epics</h3>
              <button
                className="btn small create inline-btn"
                onClick={onCreateEpicsBulk}
                disabled={selectedEpics.length === 0}
              >
                + Create Epics
              </button>
            </div>

            {hierarchy.map((item, i) => {
              // Use index as unique identifier if ID is not available or not unique
              const epicIdentifier = item.epic.id || `epic-${i}`;
              const isSelected = selectedEpics.includes(epicIdentifier);
              
              return (
              <div
                key={item.epic.id || i}
                className={`ticket-card epic-card ${
                  selectedEpic === i ? "selected" : ""
                }`}
              >
                <div className="ticket-header">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(e) => {
                      e.stopPropagation(); // Prevent event bubbling
                      if (e.target.checked) {
                        // Only add if not already in the array
                        setSelectedEpics((prev) => {
                          if (prev.includes(epicIdentifier)) {
                            return prev; // Already selected, no change
                          }
                          const updated = [...prev, epicIdentifier];
                          // Update global flag
                          setSelected((prevSelected) => ({
                            ...prevSelected,
                            epic: true,
                          }));
                          return updated;
                        });
                      } else {
                        // Remove this specific epic identifier
                        setSelectedEpics((prev) => {
                          const updated = prev.filter((id) => id !== epicIdentifier);
                          // Update global flag based on the NEW array length
                          setSelected((prevSelected) => ({
                            ...prevSelected,
                            epic: updated.length > 0,
                          }));
                          return updated;
                        });
                      }
                    }}
                    onClick={(e) => e.stopPropagation()} // Also stop on click
                  />

                  <h4 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEpicClick(item.epic, i);
                    }}
                  >
                    {item.epic.fields.summary}
                  </h4>

                  <div className="ticket-actions">
                    <LiaPenSolid
                      className="icon edit"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit("Epic", item.epic, i);
                      }}
                    />
                    <FaTrashAlt
                      className="icon delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete("Epic", item.epic);
                      }}
                    />
                  </div>
                </div>
                <p>
                  {
                    item.epic.fields.description?.content?.[0]?.content?.[0]
                      ?.text
                  }
                </p>
              </div>
              );
            })}
          </div>

          {/* ----- User Stories ----- */}
          <div className="ticket-column">
            <div className="column-header">
              <h3>User Stories</h3>
              <button
                className="btn small create inline-btn"
                onClick={onCreateStoriesBulk}
                disabled={selectedStories.length === 0}
              >
                + Create Stories
              </button>
            </div>

            {selectedEpic !== null && selectedEpic !== undefined ? (
              currentStories.map((storyItem, j) => {
                // Use index as unique identifier if ID is not available or not unique
                const storyIdentifier = storyItem.story.id || `story-${selectedEpic}-${j}`;
                const isStorySelected = selectedStories.includes(storyIdentifier);
                
                return (
                <div
                  key={j}
                  className={`ticket-card story-card ${
                    selectedStory === storyItem.story ? "selected" : ""
                  }`}
                >
                  <div className="ticket-header">
                    <input
                      type="checkbox"
                      checked={isStorySelected}
                      onChange={(e) => {
                        e.stopPropagation();
                        const checked = e.target.checked;

                        if (checked) {
                          setSelectedStories((prev) => {
                            if (!prev.includes(storyIdentifier)) {
                              return [...prev, storyIdentifier];
                            }
                            return prev;
                          });
                        } else {
                          setSelectedStories((prev) => {
                            const updated = prev.filter(
                              (st) => st !== storyIdentifier
                            );
                            // Update draft selection flags
                            setSelected((prevSelected) => ({
                              ...prevSelected,
                              story: updated.length > 0,
                            }));
                            return updated;
                          });
                        }
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />

                    <h4 onClick={(e) => {
                      e.stopPropagation();
                      handleStoryClick(storyItem.story, j, selectedEpic);
                    }}>
                      {storyItem.story.fields.summary}
                    </h4>
                    <div className="ticket-actions">
                      <LiaPenSolid
                        className="icon edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit("Story", storyItem.story, j, selectedEpic);
                        }}
                      />
                      <FaTrashAlt
                        className="icon delete"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete("Story", storyItem.story);
                        }}
                      />
                    </div>
                  </div>
                  <p>
                    {
                      storyItem.story.fields.description?.content?.[0]
                        ?.content?.[0]?.text
                    }
                  </p>
                  {/* <button
                  className="btn small create"
                  onClick={() => onCreateStoriesBulk()}
                >
                  + Create Stories
                </button> */}
                </div>
                );
              })
            ) : (
              <p className="hint-text">Select an Epic to view its stories</p>
            )}
          </div>

          {/* ----- Tasks (Subtasks) ----- */}
          <div className="ticket-column">
            {/* <h3>Tasks</h3> */}
            <div className="column-header">
              <h3>Sub Tasks</h3>
              <button
                className="btn small create inline-btn"
                onClick={onCreateSubTasksBulk}
                disabled={selectedSubTasks.length === 0}
              >
                + Sub Tasks
              </button>
            </div>
            {selectedStory !== null && selectedStory !== undefined ? (
              currentTasks.map((task, k) => {
                // Use index as unique identifier if ID is not available or not unique
                const storyIndex = currentStories.findIndex(s => s.story === selectedStory);
                const subtaskIdentifier = task.id || `subtask-${selectedEpic}-${storyIndex}-${k}`;
                const isSubTaskSelected = selectedSubTasks.includes(subtaskIdentifier);
                
                return (
                <div key={k} className="ticket-card task-card">
                  <div className="ticket-header">
                    <input
                      type="checkbox"
                      checked={isSubTaskSelected}
                      onChange={(e) => {
                        e.stopPropagation();
                        const checked = e.target.checked;

                        if (checked) {
                          setSelectedSubTasks((prev) => {
                            if (!prev.includes(subtaskIdentifier)) {
                              return [...prev, subtaskIdentifier];
                            }
                            return prev;
                          });
                        } else {
                          setSelectedSubTasks((prev) => {
                            const updated = prev.filter(
                              (id) => id !== subtaskIdentifier
                            );
                            // Update draft selection flags
                            setSelected((prevSelected) => ({
                              ...prevSelected,
                              subtask: updated.length > 0,
                            }));
                            return updated;
                          });
                        }
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />

                    <h4 onClick={(e) => {
                      e.stopPropagation();
                      // Also check/uncheck the checkbox when clicking
                      if (!isSubTaskSelected) {
                        setSelectedSubTasks((prev) => {
                          if (!prev.includes(subtaskIdentifier)) {
                            return [...prev, subtaskIdentifier];
                          }
                          return prev;
                        });
                      }
                    }}>{task.fields.summary}</h4>
                    <div className="ticket-actions">
                      <LiaPenSolid
                        className="icon edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit("Sub-task", task, k, { epicIndex: selectedEpic, storyIndex: currentStories.findIndex(s => s.story === selectedStory) });
                        }}
                      />
                    <FaTrashAlt
                      className="icon delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete("Task", task);
                      }}
                    />
                  </div>
                </div>
                  <p>
                    {task.fields.description?.content?.[0]?.content?.[0]?.text}
                  </p>
                </div>
                );
              })
            ) : (
              <p className="hint-text">Select a Story to view its tasks</p>
            )}
          </div>
        </div>
        {/* ----- Action Buttons ----- */}
        <div className="tickets-buttons">
          <div>
            <button className="btn blue" onClick={openTitleDialogBox}>
              Save as Draft
            </button>
          </div>
        </div>
        <AlertDialogSlide
          open={openDialog}
          handleClose={handleCloseDialog}
          title={dialogTitle}
          message={dialogMessage}
        />
      </div>
      <Dialog
        open={openTitleDialog}
        onClose={closeTtileDIalogBox}
        aria-labelledby="Save as Draft title"
        aria-describedby="You are going to provide a title when saving draft tickets."
      >
        <DialogTitle id="dialog-title">{"Save As"}</DialogTitle>
        <DialogContent>
          <TextField
            id="review-title"
            variant="outlined"
            fullWidth
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
          />
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            size="medium"
            startIcon={<FiSave />}
            onClick={handleSaveDraft}
            className="button-action"
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <UpdateCardUtility
        open={openUpdateCard}
        onClose={() => {
          setOpenUpdateCard(false);
          setSelectedTicket(null);
          setOriginalTicketId(null);
          setOriginalTicketKey(null);
          setSelectedEpicIndex(null);
          setSelectedStoryIndex(null);
          setSelectedSubTaskIndex(null);
          setEditType(null);
        }}
        ticket={selectedTicket}
        onSave={handleTicketUpdate} // <-- Added handler
      />
    </>
  );
}

export default BusinessGTickets;
