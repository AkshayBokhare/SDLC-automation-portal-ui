import React from "react";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Snackbar,
  Typography,
} from "@mui/material";
import { MdFileUpload } from "react-icons/md";
import images from "../../images";
import "./UploadedBrd.css";

const UploadedBrd = () => {
  const handleBrdReplace = () => {
  };


  return (
    <Box m={3}>
      <Paper elevation={3} className="brd__container">
        <Box className="brd__container-icon">
          <img src={images.uploadCheck} alt="valid-check-icon" width="62px" />
        </Box>
        <Box className="brd__container-info">
          <Box className="brd-doc-actions">
            <Box className="brd-headers">
              <Typography variant="h6" gutterBottom>
                BRD uploaded Successfully
              </Typography>
              <Stack direction="row" spacing={3}>
                <Typography variant="h5" gutterBottom>
                  LMS Portal Redesign
                </Typography>
                <Chip size="small" label="Draft" id="brd-status"/>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2} className="brd-buttons">
              <Button variant="outlined" size="medium">
                Save as Draft
              </Button>
              <Button variant="outlined" size="medium">
                Export PDF
              </Button>
              <Button variant="contained" size="medium">
                Send to client
              </Button>
            </Stack>
          </Box>
          <Box className="brd-doc-info">
            <MdFileUpload fontSize={32} />
            <Box>
              <Box className="brd-doc-name">
                {/* <Stack direction="column" spacing={0.25}> */}
                <Typography variant="h6">Uploaded Document</Typography>
                <Typography variant="subtitle2" onClick={handleBrdReplace}>
                  Replace
                </Typography>
              </Box>

              <Stack direction="column">
                <Typography variant="subtitle1">
                  Text_Document_1.pdf (0.86 MB)
                </Typography>
                <Typography variant="subtitle1">
                  Document content has been extracted and parsed. You can review
                  & edit sections below.
                </Typography>
              </Stack>
            </Box>

            {/* </Stack> */}
            {/* <Typography variant="subtitle2">Replace</Typography> */}
            {/* </Box> */}
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default UploadedBrd;
