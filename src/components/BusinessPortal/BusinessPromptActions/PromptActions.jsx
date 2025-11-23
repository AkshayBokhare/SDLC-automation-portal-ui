import { useState, useRef } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { BsInfoCircle } from "react-icons/bs";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { RiGeminiLine } from "react-icons/ri";
import { MdFileUpload } from "react-icons/md";
import { LuUpload } from "react-icons/lu";
import { LuFileCheck } from "react-icons/lu";
import "./PromptActions.css";
import { createBrd, createTickets } from "../../../Service/BusinessService";

const BusinessPromptActions = ({ setTicketData, selectedAgent}) => {
  const [prompt, setPrompt] = useState("");

  const [openBrdModal, setOpenModal] = useState(false);
  const [uploadBrd, setUploadBrd] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const fileInputRef = useRef(null);

  const openExistingBrdUploadModal = () => setOpenModal(true);
  const closeExistingBrdUploadModal = () => {
    setOpenModal(false);
    setSelectedFile(null);
    setUploadBrd(true);
  };
const [loading, setLoading] = useState(false);
  // File input, when box is clicked.
  const handleBoxClick = () => {
    fileInputRef.current.click();
  };

  // File selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const allowedExtensions = ["pdf", "doc", "docx"];
    const extension = file.name.split(".").pop().toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      alert("Please upload a PDF, DOC, or DOCX file.");
      return;
    }

    setSelectedFile(file);
    setUploadBrd(false); // Enable upload button
  };

  const handleFileUpload = () => {
    if (!selectedFile) {
      alert("No file Selected!");
      return;
    }

    // Storing the file locally
    setUploadedFile(selectedFile);
    setOpenModal(false);
    setSelectedFile(null);
    setUploadBrd(true);
  };

  const clearPromptArea = () =>{
      setPrompt("");
  }

  const generateJiraTickets = async () => {
     setLoading(true);
    try {
      const payload = { text: prompt };
      const response = await createTickets(payload);
      if (setTicketData) {
        setTicketData(response.data);
      } else {
        console.warn("⚠️ setTicketData not passed from parent component.");
      }
    } catch (error) {
      console.error("❌ Error while generating tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  const generateBrd = async () => {
    try {
      const payload = { text: prompt };
      const response = await createBrd(payload);
      console.log("✅ API Response:", response.data);
    } catch (error) {
      console.error("❌ Error while generating tickets:", error);
    }
  };

return (
  <>
    {loading && (
      <div className="loader-overlay">
        <div className="spinner"></div>
      </div>
    )}
    <Box className="m-3">
      <Paper elevation={3} sx={{ p: 4, mt: 3, mb: 3, bgcolor: "#2078E5" }}>
        <Stack
          direction="row"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
          }}
        >
          <div
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              alignItems: "center",
            }}
          >
            <Stack
              direction="row"
              spacing={2}
              sx={{
                display: "flex",
                justifyContent: "flexStart",
                alignItems: "start",
              }}
            >
              <IconButton size="large" sx={{ color: "white" }}>
                <HiClipboardDocumentList />
              </IconButton>
              <Stack
                spacing={0}
                sx={{ color: "white" }}
                style={{ fontSize: "15px" }}
              >
                <p sx={{ textTransform: "capitalize", m: 0 }}>
                  AI-powered project creation
                </p>
                <p sx={{ m: 0 }}>
                  Describe your project and let AI generate BRDs or Epics
                  instantly
                </p>
              </Stack>
            </Stack>
          </div>
        </Stack>
        <Box
          sx={{
            "& .MuiTextField-root": {
              m: 1,
              bgcolor: "white",
              borderRadius: "10px",
            },
          }}
          noValidate
          autoComplete="off"
        >
          <TextField
            label="Provide your prompt here *"
            multiline
            fullWidth
            rows={4}
            variant="filled"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            sx={{ border: "none", borderRadius: "10px" }}
          />
        </Box>

        <Stack direction="row" spacing={2} sx={{ ml: 1, mt: 1 }}>
          {selectedAgent !== "epic" && (
            <Button
              variant="contained"
              size="medium"
              startIcon={<RiGeminiLine />}
              className="action-button blue"
              onClick={generateBrd}
              sx={{
                bgcolor: "white",
                color: "primary.main",
                textTransform: "none",
                fontWeight: "600",
              }}
            >
              Generate BRD with AI
            </Button>
          )}

          {selectedAgent !== "brd" && (
            <Button
              variant="contained"
              size="medium"
              startIcon={<RiGeminiLine />}
              className="action-button blue"
              onClick={generateJiraTickets}
            >
              Generate tickets with AI
            </Button>
          )}

          {selectedAgent !== "epic" && (
            <Button
              variant="contained"
              size="medium"
              startIcon={<LuUpload />}
              className="action-button blue"
              onClick={openExistingBrdUploadModal}
            >
              Upload BRD
            </Button>
          )}

          <Button
            variant="contained"
            size="medium"
            className="action-button blue"
            onClick={clearPromptArea}
          >
            Clear
          </Button>

          <Button
            variant="contained"
            spacing={2}
            size="medium"
            startIcon={<BsInfoCircle />}
            className="action-button black"
            // sx={{
            //   bgcolor: "white",
            //   color: "primary.main",
            //   textTransform: "capitalize",
            //   fontWeight: "600",
            // }}
          >
            Show Workflow Guide
          </Button>
        </Stack>
      </Paper>
    </Box>

    <Dialog
      open={openBrdModal}
      onClose={closeExistingBrdUploadModal}
      aria-labelledby="Upload Existing BRD"
      aria-describedby="You are going to upload existing BRD Document here."
    >
      <DialogTitle id="dialog-title">{"Upload Existing BRD"}</DialogTitle>
      <DialogContent>
        <DialogContentText id="dialog-description">
          Upload your Business Requirements Document to generate Epics
        </DialogContentText>

        <Stack className="Modal__body">
          <Box id="brd-doc-upload" onClick={handleBoxClick}>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

            <IconButton disabled={!!selectedFile}>
              {selectedFile ? (
                <LuFileCheck fontSize={45} id="uploadIcon" />
              ) : (
                <LuUpload fontSize={45} id="uploadIcon" />
              )}
            </IconButton>

            {selectedFile ? (
              <Typography id="method" variant="body1">
                {selectedFile.name}
              </Typography>
            ) : (
              <>
                <Typography id="method" variant="body1">
                  Click to upload or drag and drop
                </Typography>
                <Typography id="docType" variant="body2">
                  PDF, DOC, or DOCX (max 10 MB)
                </Typography>
              </>
            )}
          </Box>
          <Box id="upload-warning">
            <Typography>
              Once uploaded, the BRD will be available for review and you can
              generate Epics from it.
            </Typography>
          </Box>
        </Stack>
      </DialogContent>

      {/* <Box className="Modal__header">
                
                <Typography id="modal-description" variant="body1"
                    sx={{ mt: 1, fontWeight: 400, color: "var(--text-light)", }}>
                    Upload your Business Requirements Document to generate Epics
                </Typography>
            </Box> */}

      <DialogActions className="Dialog__actions">
        <Button
          variant="outlined"
          size="medium"
          onClick={closeExistingBrdUploadModal}
        >
          cancel
        </Button>
        <Button
          variant="contained"
          size="medium"
          disabled={uploadBrd}
          startIcon={<LuUpload />}
          onClick={handleFileUpload}
          autoFocus
          id="doc-upload"
        >
          Upload & Continue
        </Button>
      </DialogActions>
    </Dialog>
  </>
);
};

export default BusinessPromptActions;
