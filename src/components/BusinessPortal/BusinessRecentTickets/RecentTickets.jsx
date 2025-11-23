import { useEffect, useRef, useState } from "react";
import "./RecentTickets.css";
import { getRecentTickets } from "../../../Service/BusinessService";

function RecentTickets() {
  const [tickets, setTickets] = useState([]);
  const hasFetched = useRef(false); // prevents double call

  const fetchRecentTickets = async () => {
    try {
      const response = await getRecentTickets();

      const mapped = response.data.issues.map((issue) => ({
        key: issue.key,
        summary: issue.fields.summary || "",
        status: issue.fields.status?.name || "No Status",
        assignee: issue.fields.assignee?.displayName || "Unassigned",
        reporter: issue.fields.reporter?.displayName || "Unknown",
        // <-- add the issue link here (note: your response shows it as top-level `issue_link`)
        issueLink: issue.issue_link || issue.self || null,
      }));

      setTickets(mapped);
    } catch (err) {
      console.error("Error fetching tickets:", err);
    }
  };

  useEffect(() => {
    if (!hasFetched.current) {
      hasFetched.current = true;
      fetchRecentTickets();
    }
  }, []);

  return (
    <div className="recent-projects">
      <h3>Recent Tickets</h3>

      <table className="projects-table">
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Summary</th>
            <th>Status</th>
            <th>Assignee</th>
            <th>Reporter</th>
            <th>Last Modify</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((t, i) => (
            <tr key={i}>
              <td>
                {t.issueLink ? (
                  <a
                    href={t.issueLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${t.key} in new tab`}
                  >
                    {t.key}
                  </a>
                ) : (
                  t.key
                )}
              </td>
              <td>
                {t.issueLink ? (
                  <a
                    href={t.issueLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t.summary}
                  >
                    {t.summary}
                  </a>
                ) : (
                  t.summary
                )}
              </td>
              <td>
                <span
                  className={`status ${t.status
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {t.status}
                </span>
              </td>
              <td>{t.assignee}</td>
              <td>{t.reporter}</td>
              <td>{/* Last Modify - populate if you have the field */}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTickets;
