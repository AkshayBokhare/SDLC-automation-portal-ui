import React from 'react';
import './BusinessKpiCards.css';
import { Avatar, Box, Card, CardHeader, CardMedia, CardContent, CardActions, Collapse, IconButton, Paper, Slider, Typography } from '@mui/material';
import { FaArrowTrendUp } from "react-icons/fa6";
import { FiCheckCircle } from "react-icons/fi";
import { HiOutlineBolt } from "react-icons/hi2";

const BusinessKpiCards = () => {




    return (
        <Box elevation={3} sx={{ m: 2 }} className="cards-container">

            <Card sx={{ width: '25%', height: '240px', borderRadius: '12px' }} className='card'>
                <CardContent sx={{ m: 1, height: '100%'}}>
                    <Box sx={{ height: '100%', display: "flex", flexDirection: "column", justifyContent:"space-between"}}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Typography gutterBottom>BA Productivity</Typography>
                            <IconButton aria-label="productivity index" size="large"
                                sx={{ bgcolor: "#E4EEFF", color: "#2078E5" }}>
                                <FaArrowTrendUp fontSize={25} />
                            </IconButton>
                        </Box>

                        <Box>
                            <Typography gutterBottom variant="body1">12.5 hrs</Typography>
                            <Typography gutterBottom variant="body2"
                                sx={{ fontWeight: 400 }}>
                                Time saved this week
                            </Typography>
                            <Slider size="small" defaultValue={80} disabled />
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            <Card sx={{ width: '25%', height: '240px', borderRadius: '12px' }} className='card'>
                <CardContent sx={{ m: 1, height: '100%'}}>
                    <Box sx={{ height: '100%', display: "flex", flexDirection: "column", justifyContent:"space-between"}}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Typography gutterBottom>AI Accuracy</Typography>
                            <IconButton aria-label="productivity index" size="large"
                                sx={{ bgcolor: "#E9F5E9", color: "#4CAF50" }}>
                                <FiCheckCircle fontSize={25} />
                            </IconButton>
                        </Box>

                        <Box>
                            <Typography gutterBottom variant="body1">94%</Typography>
                            <Typography gutterBottom variant="body2"
                                sx={{ fontWeight: 400 }}>
                                Stories Approved
                            </Typography>
                            <Slider size="small" defaultValue={90} disabled />
                        </Box>
                    </Box>
                </CardContent>
            </Card>

            <Card sx={{ width: '25%', height: '240px', borderRadius: '12px' }} className='card'>
                <CardContent sx={{ m: 1, height: '100%'}}>
                    <Box sx={{ height: '100%', display: "flex", flexDirection: "column", justifyContent:"space-between"}}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <Typography gutterBottom>JIRA Sync Success</Typography>
                            <IconButton aria-label="productivity index" size="large"
                                sx={{ bgcolor: "#FFF7E0", color: "#FFc107" }}>
                                <HiOutlineBolt fontSize={25} />
                            </IconButton>
                        </Box>

                        <Box>
                            <Typography gutterBottom variant="body1">98%</Typography>
                            <Typography gutterBottom variant="body2"
                                sx={{ fontWeight: 400 }}>
                                Completed syncs
                            </Typography>
                            <Slider size="small" defaultValue={95} disabled />
                        </Box>
                    </Box>
                </CardContent>
            </Card>

        </Box>
    )
}

export default BusinessKpiCards
