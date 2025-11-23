import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { PiBookOpen } from "react-icons/pi";
import { LuListTree } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa";
import { HiOutlineBolt } from "react-icons/hi2";
import { FaRegCheckCircle } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";

import "./AgentSwitchDialog.css";

const AgentSwitchDialog = ({ onSelectAgent, onClose }) => {
  const [openDialog, setOpenDialog] = useState(true);

  const closeDialogBox = () => {
    setOpenDialog(false);
    onClose();
  };

  const handleGenerateBrd = () => {
    onSelectAgent("brd");
    closeDialogBox();
  };

  const handleGenerateEpics = () => {
    onSelectAgent("epic");
    closeDialogBox();
  };

  return (
    <>
      <Dialog
        open={openDialog}
        // onClose={closeDialogBox}
        aria-labelledby="Decide whether to get BRD or Tickets"
        aria-describedby="Here, you will decide whether to generate a BRD Document or directly Jira Tickets."
        id="landing-dialog"
      >
        <Stack direction="row" spacing={1} id="dialog-head">
          <Box className="header-icon">
            <FaWandMagicSparkles fontSize={40} />
          </Box>
          <Box>
            <DialogTitle id="dialog-title">
              {"AI Powered Ticket Generation"}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="dialog-desc">
                Choose an AI module to generate requirements
              </DialogContentText>
            </DialogContent>
          </Box>
        </Stack>

        <div id="horizontal-break"></div>

        <Stack direction="row" spacing={3} id="dialog-content">
          <Paper elevation={4} className="decision-cards">
            <Stack direction="column" spacing={2}>
              <Box className="switch-icon left">
                <PiBookOpen fontSize={30} />
              </Box>
              <Typography variant="h6">Generate BRD</Typography>
              <Typography variant="body1">
                AI-powered Business Requirements Document generation with
                comprehensive details
              </Typography>
              <Stack direction="row" spacing={2}>
                <Chip
                  label="AI-Powered"
                  icon={<HiOutlineBolt />}
                  className="dialog-chip"
                />
                <Chip
                  label="Structured"
                  icon={<FaRegCheckCircle />}
                  className="dialog-chip"
                />
              </Stack>
              <Button
                variant="text"
                endIcon={<FaArrowRight />}
                onClick={handleGenerateBrd}
              >
                Get Started
              </Button>
            </Stack>
          </Paper>

          <Paper elevation={4} className="decision-cards">
            <Stack direction="column" spacing={2}>
              <Box className="switch-icon right">
                <LuListTree fontSize={30} />
              </Box>
              <Typography variant="h6">Generate Epics</Typography>
              <Typography variant="body1">
                Break down requirements into user stories and epics
                automatically
              </Typography>
              <Stack direction="row" spacing={2}>
                <Chip
                  label="AI-Powered"
                  icon={<HiOutlineBolt />}
                  className="dialog-chip"
                />
                <Chip
                  label="Organised"
                  icon={<FaRegCheckCircle />}
                  className="dialog-chip"
                />
              </Stack>
              <Button
                variant="text"
                endIcon={<FaArrowRight />}
                onClick={handleGenerateEpics}
              >
                Get Started
              </Button>
            </Stack>
          </Paper>
        </Stack>

        <Paper elevation={2} id="dialog-footer">
          <Stack direction="row" id="footer-message">
            <HiOutlineSparkles fontSize={35} />
            <Stack direction="column">
              <Typography>AI-Powered Intelligence:</Typography>
              <Typography>
                Our advanced AI modules analyze your input and generate
                comprehensive documentation railored to your needs.
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      </Dialog>
    </>
  );
};

export default AgentSwitchDialog;
