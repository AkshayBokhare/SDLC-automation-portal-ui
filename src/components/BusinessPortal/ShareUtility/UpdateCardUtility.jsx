import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  TextField,
  IconButton,
  Chip,
  Typography,
  Box,
  Button,
  Avatar,
  Stack,
  Paper,
  Autocomplete,
  MenuItem,
} from "@mui/material";



import { IoClose } from "react-icons/io5";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { LocalizationProvider, DatePicker } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import "./UpdateCardUtility.css";

const priorityOptions = ["Lowest", "Low", "Medium", "High", "Highest"];
const issueTypeOptions = ["Task", "Bug", "Story", "Epic", "Improvement"];

const extractDescriptionText = (desc) => {
  try {
    if (!desc) return "";
    return desc.content
      ?.map((p) =>
        p.content?.map((c) => (c.type === "text" ? c.text : "")).join("")
      )
      .join("\n\n");
  } catch {
    return typeof desc === "string" ? desc : "";
  }
};

export default function UpdateCardUtility({ open, onClose, ticket, onSave }) {
  const [summary, setSummary] = useState("");
  const [project, setProject] = useState("");
  const [issueType, setIssueType] = useState("");
  const [priority, setPriority] = useState("");
  const [labels, setLabels] = useState([]);
  const [components, setComponents] = useState([]);
  const [createDate, setCreateDate] = useState(null); // customfield_10059
  const [dueDate, setDueDate] = useState(null); // duedate
  const [acceptanceCriteria, setAcceptanceCriteria] = useState([]); // customfield_10092
  const [descriptionText, setDescriptionText] = useState("");

  useEffect(() => {
    if (!ticket) return;
    const f = ticket.fields;
    setSummary(f.summary || "");
    setProject(f.project?.key || "");
    setIssueType(f.issuetype?.name || "");
    setPriority(f.priority?.name || "");
    setLabels(f.labels || []);
    setComponents(f.components?.map((c) => c.name) || []);
    setCreateDate(f.customfield_10059 ? new Date(f.customfield_10059) : null);
    setDueDate(f.duedate ? new Date(f.duedate) : null);
    // Handle both string and array formats for acceptanceCriteria
    const acceptanceCriteriaValue = f.customfield_10092 || [];
    setAcceptanceCriteria(Array.isArray(acceptanceCriteriaValue) ? acceptanceCriteriaValue : [acceptanceCriteriaValue]);
    setDescriptionText(extractDescriptionText(f.description));
  }, [ticket]);

  if (!ticket) return null;

const handleSave = () => {
  const updated = {
    ...ticket,
    // Preserve original ID and key
    id: ticket.id,
    key: ticket.key,
    fields: {
      ...ticket.fields,
      summary,
      project: { key: project },
      issuetype: { name: issueType },
      priority: priority ? { name: priority } : null,
      labels,
      components: components.map((c) => ({ name: c })),
      customfield_10059: createDate ? createDate.toISOString() : null,
      duedate: dueDate ? dueDate.toISOString().split("T")[0] : null,
      customfield_10092: acceptanceCriteria,
      description: {
        type: "doc",
        version: 1,
        content: [
          {
            type: "paragraph",
            content: [{ type: "text", text: descriptionText || "" }],
          },
        ],
      },
    },
  };

  onSave(updated); // ⬅ Send back correct updated ticket
};





  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogContent>
        <div elevation={8} className="updateCardContainer">
          {/* Top Header */}
          <Box className="topRow">
            <Avatar className="updateCardAvatar">
              {project?.[0]?.toUpperCase() || "P"}
            </Avatar>
            <Box className="titleArea">
              <TextField
                label="Summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                fullWidth
                variant="standard"
                InputProps={{ disableUnderline: true }}
                className="summaryInput"
              />
            </Box>
          </Box>

          <Box component="hr" className="divider" />
          <Stack spacing={3}>
            {/* Project Name */}
            <TextField
              label="Project"
              value={project}
              onChange={(e) => setProject(e.target.value)}
              fullWidth
              margin="normal"
            />

            {/* Issue Type + Priority */}
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Box sx={{ flex: 1 }}>
                <TextField
                  select
                  fullWidth
                  label="Issue Type"
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                >
                  {issueTypeOptions.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>
              <Box sx={{ flex: 1 }}>
                <TextField
                  select
                  fullWidth
                  label="Priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  {priorityOptions.map((p) => (
                    <MenuItem key={p} value={p}>
                      {p}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>
            </Box>

            {/* Description */}
            <Box className="section">
              <Typography variant="subtitle1" className="sectionTitle">
                Description
              </Typography>
              <TextField
                multiline
                rows={4}
                fullWidth
                value={descriptionText}
                onChange={(e) => setDescriptionText(e.target.value)}
                placeholder="Add a description..."
              />
            </Box>

            {/* Components */}
            <Autocomplete
              multiple
              freeSolo
              options={[]}
              value={components}
              onChange={(e, val) => setComponents(val)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => {
                  const { key, ...tagProps } = getTagProps({ index });
                  return <Chip key={key} label={option} {...tagProps} />;
                })
              }
              renderInput={(params) => (
                <TextField {...params} label="Components" />
              )}
            />

            {/* Labels */}
            <Autocomplete
              multiple
              freeSolo
              options={[]}
              value={labels}
              onChange={(e, val) => setLabels(val)}
              renderInput={(params) => <TextField {...params} label="Labels" />}
            />
          </Stack>

          {/* Dates */}
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <Box sx={{ flex: 1 }}>
                <DatePicker
                  label="Create Date"
                  value={createDate}
                  onChange={(newValue) => setCreateDate(newValue)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                    },
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <DatePicker
                  label="Due Date"
                  value={dueDate}
                  onChange={(newValue) => setDueDate(newValue)}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                    },
                  }}
                />
              </Box>
            </Box>
          </LocalizationProvider>

          {/* Acceptance Criteria */}
          <TextField
            label="Acceptance Criteria"
            fullWidth
            multiline
            rows={4}
            value={Array.isArray(acceptanceCriteria) ? acceptanceCriteria.join("\n") : (acceptanceCriteria || "")}
            onChange={(e) => setAcceptanceCriteria(e.target.value.split("\n"))}
            sx={{ mt: 3 }}
          />

          {/* Save Button */}
          <Box className="saveBtnArea">
            <Button variant="contained" onClick={onClose}>
              Close
            </Button>
            <Button variant="contained" onClick={handleSave}>
              Save
            </Button>
          </Box>
        </div>
      </DialogContent>
    </Dialog>
  );
}
