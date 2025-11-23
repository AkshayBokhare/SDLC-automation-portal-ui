import axios from "axios";
const ApiUrl = "http://127.0.0.1:8086/v1/sdlc/";

const api = axios.create({
  baseURL: ApiUrl,
});


//Generate Tickets with Json
export const createTickets =(prompt)=>{
  return api.post("/generateWithJson", prompt);
};

//Generate Brd
export const createBrd = (prompt) => {
  return api.post("/generate_brd", prompt);
};

// Create epics
export const createEpics = (epics) => {
  return api.post("/create-issue", epics);
};

// Save Jira
export const SaveDraft = (draft) => {
  return api.post("/save-draft", draft);
};

export const displayReviewTickets = () => {
  return api.get("/get-drafts");
};

export const getRecentTickets = () => {
  return api.post("/get-recent-issues");
};

export const getAllEpicAndStory = () => {
  return api.post("/get-issues");
};