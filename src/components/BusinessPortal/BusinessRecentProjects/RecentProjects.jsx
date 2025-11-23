import React from "react";
import "./RecentProjects.css";

function RecentProjects() {
  const projects = [
    {
      name: "Customer Portal Redesign",
      status: "In Progress",
      lastModified: "2 hours ago",
      brd: "Approved",
      epics: 5,
      stories: 23,
      jira: "Synced",
    },
    {
      name: "Mobile App Authentication",
      status: "Review",
      lastModified: "1 day ago",
      brd: "Pending",
      epics: 3,
      stories: 15,
      jira: "Pending",
    },
    {
      name: "Analytics Dashboard",
      status: "Completed",
      lastModified: "3 days ago",
      brd: "Approved",
      epics: 4,
      stories: 18,
      jira: "Synced",
    },
    {
      name: "Payment Gateway Integration",
      status: "In Progress",
      lastModified: "5 hours ago",
      brd: "Approved",
      epics: 2,
      stories: 12,
      jira: "Synced",
    },
    {
      name: "Admin Panel Enhancements",
      status: "Planning",
      lastModified: "1 week ago",
      brd: "Draft",
      epics: 6,
      stories: 0,
      jira: "Not Synced",
    },
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "In Progress":
        return "status in-progress";
      case "Review":
        return "status review";
      case "Completed":
        return "status completed";
      case "Planning":
        return "status planning";
      default:
        return "status";
    }
  };

  const getBrdClass = (brd) => {
    switch (brd) {
      case "Approved":
        return "badge approved";
      case "Pending":
        return "badge pending";
      case "Draft":
        return "badge draft";
      default:
        return "badge";
    }
  };

  const getJiraClass = (jira) => {
    switch (jira) {
      case "Synced":
        return "badge synced";
      case "Pending":
        return "badge pending";
      case "Not Synced":
        return "badge not-synced";
      default:
        return "badge";
    }
  };

  return (
    <div className="recent-projects">
      <h3>Recent Projects</h3>
      <table className="projects-table">
        <thead>
          <tr>
            <th>Project Name</th>
            <th>Status</th>
            <th>Last Modified</th>
            <th>BRD</th>
            <th>Epics</th>
            <th>Stories</th>
            <th>Jira Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {projects.map((proj, i) => (
            <tr key={i}>
              <td>{proj.name}</td>
              <td>
                <span className={getStatusClass(proj.status)}>
                  {proj.status}
                </span>
              </td>
              <td>{proj.lastModified}</td>
              <td>
                <span className={getBrdClass(proj.brd)}>{proj.brd}</span>
              </td>
              <td>{proj.epics}</td>
              <td>{proj.stories}</td>
              <td>
                <span className={getJiraClass(proj.jira)}>{proj.jira}</span>
              </td>
              <td className="actions">⋮</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentProjects;
