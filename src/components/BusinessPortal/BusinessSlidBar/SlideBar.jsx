import * as React from "react";
import {
  Box,
  Drawer,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import "./SlideBar.css"; // 👈 Import CSS

// ✅ Icons
import { IoIosHome } from "react-icons/io";
import { IoDocument, IoFlash } from "react-icons/io5";
import { SiJira } from "react-icons/si";
import { IoMdSettings } from "react-icons/io";
import { MdRateReview } from "react-icons/md";

function SlideBar({ active, onMenuSelect }) {
  // const [active, setActive] = React.useState("Dashboard");

  const menuItems = [
    { text: "Dashboard", icon: <IoIosHome /> },
    // { text: "BRD’s", icon: <IoDocument /> },
    { text: "All Epics & Stories", icon: <IoFlash /> },
    { text: "Analytics", icon: <SiJira /> },
    { text: "Settings", icon: <IoMdSettings /> },
    { text: "Review", icon: <MdRateReview /> },
  ];

  return (
    <Drawer
      variant="permanent"
      className="sidebar-drawer"
      classes={{ paper: "sidebar-paper" }}
    >
      <Box className="sidebar-box">
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                // onClick={() => setActive(item.text)}
                onClick={() => onMenuSelect(item.text)}
                className={`menu-item ${active === item.text ? "active" : ""}`}
              >
                <ListItemIcon
                  className={`menu-icon ${
                    active === item.text ? "active-icon" : ""
                  }`}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    className: `menu-text ${
                      active === item.text ? "active-text" : ""
                    }`,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Divider />
      </Box>
    </Drawer>
  );
}

export default SlideBar;
