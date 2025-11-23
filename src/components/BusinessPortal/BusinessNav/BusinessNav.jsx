import images from '../../images';
import {Box, Badge, Divider, IconButton, Stack, Typography } from '@mui/material';
import { FaGear } from "react-icons/fa6";
import { FaRegBell } from "react-icons/fa";
import { BsPersonCircle } from "react-icons/bs";
import './BusinessNav.css';

const BusinessNav = () => {

    const loggedInPerson = {
        name: "Emma John",
        role: "Business Analyst",
    };

    return (
        <>
            <nav className='business__navbar'>
            {/* <AppBar position="static"> */}
                {/* <AppBar position="static"
                sx={{bgcolor: "white", height: "92px", display: "flex", justifyContent: "space-between", alignItems: "center"}}> */}

                <Box sx={{ ml: "2.25rem", display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "1.25rem" }}>
                    <img src={images.companyLogo} alt="logo" style={{ width: "3rem" }} />

                    <Typography
                        variant="h6"
                        sx={{ fontSize: "24px", fontWeight: 800, background: 'none' }}>

                        <Box component="span"
                            sx={{
                                background: "linear-gradient(90deg, #ff8c00, #ff5722)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                                textShadow: "0 2px 4px rgba(255, 140, 0, 0.3)",
                            }}>SDLC</Box>
                        <Box component="span"
                            sx={{ color: "#2c3e50", fontWeight: 600, ml: 0.5,}}> Ecosystem
                        </Box>
                    </Typography>
                </Box>

                <div className='business__navbar-actions'>
                    <Stack direction="row" spacing={1}
                        sx={{ display: 'flex', justifyContent: 'flexEnd', alignItems: 'center' }}
                        className='business__navbar-action-icons'>
                        <IconButton aria-label="account-settings" size="large">
                            <FaGear fontSize={30} />
                        </IconButton>
                        <IconButton aria-label="notifications" size="large">
                            <Badge badgeContent={2} color="error">
                                <FaRegBell fontSize={30} />
                            </Badge>
                        </IconButton>
                    </Stack>
                    {/* <div className='vertical-line'></div> */}
                    <Divider orientation="vertical" variant="middle" flexItem />

                    <Box
                        sx={{ ml: "1rem", display: "flex", alignItems: "center", gap: "2rem", }}>
                        {/* Person Info */}
                        <Stack spacing={0.5}>
                            <Typography variant="h6"
                                sx={{ fontSize: "24px", fontWeight: 600, color: "var(--text-dark)", }}>
                                {loggedInPerson.name}
                            </Typography>

                            <Typography variant="body2"
                                sx={{ fontWeight: 400, color: "var(--text-light)", }}>
                                {loggedInPerson.role}
                            </Typography>
                        </Stack>

                        {/* Avatar Icon */}
                        <BsPersonCircle fontSize={40} color="black" />
                    </Box>

                </div>
            </nav>


            {/* <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" sx={{ height: "92px", }}>
                    
                    <Toolbar>
                        <Box sx={{ ml: "2.25rem", display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "1.25rem" }}>
                            <img src={images.companyLogo} alt="logo" style={{ width: "3rem" }} />

                            <Typography
                                variant="h6"
                                sx={{ fontSize: "24px", fontWeight: 800, background: 'none' }}>

                                <Box component="span"
                                    sx={{
                                        background: "linear-gradient(90deg, #ff8c00, #ff5722)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                        textShadow: "0 2px 4px rgba(255, 140, 0, 0.3)",
                                    }}>SDLC
                                </Box>
                                <Box component="span"
                                    sx={{
                                        color: "#2c3e50",
                                        fontWeight: 600,
                                        ml: 0.5,
                                    }}> Ecosystem
                                </Box>
                            </Typography>
                        </Box>


                        <Box sx={{ flexGrow: 1 }} />
                        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                            <IconButton size="large" aria-label="show 4 new mails" color="inherit">
                                <Badge badgeContent={4} color="error">
                                    <FaGear />
                                </Badge>
                            </IconButton>
                            <IconButton size="large" aria-label="show 2 new notifications"
                                color="inherit"
                            >
                                <Badge badgeContent={2} color="error">
                                    <FaRegBell />
                                </Badge>
                            </IconButton>
                            <IconButton size="large" edge="end" aria-label="account of current user"
                                //   aria-controls={menuId}
                                aria-haspopup="true"
                                //   onClick={handleProfileMenuOpen}
                                color="inherit">
                                <BsPersonCircle />
                            </IconButton>
                        </Box>
                        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                            <IconButton size="large" aria-label="show more"
                                //   aria-controls={mobileMenuId}
                                aria-haspopup="true"
                                //   onClick={handleMobileMenuOpen}
                                color="inherit">
                                <FaGear />
                            </IconButton>
                        </Box>
                    </Toolbar>
                </AppBar>
            </Box> */}
        </>
    )
}

export default BusinessNav;
