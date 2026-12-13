
import { useEffect, useState } from "react";
import "./LeetCodeActivity.css";
import { BadgeCheck , PersonEllipse } from "lucide-react";

const API_BASE = "https://leetcode-stats.tashif.codes";
const RECENT_API = "https://proxy.cors.dev/https://leetcode.com/graphql";

const COLORS = [
  "#eeeae2",
  "#f6d98b",
  "#e9bb59",
  "#db8d2f",
  "#a9571c"
];

// Convert a date into YYYY-MM-DD using local time
const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Format Unix timestamp from LeetCode
const formatSubmissionDate = (timestamp) => {
  const date = new Date(Number(timestamp) * 1000);

  if (Number.isNaN(date.getTime())) return "Recently";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
};

const LeetCodeActivity = ({ username }) => {
  const [contributions, setContributions] = useState([]);
  const [totalSolved, setTotalSolved] = useState(null);
  const [recentSolved, setRecentSolved] = useState([]);

  const [loading, setLoading] = useState(true);
  const [recentLoading, setRecentLoading] = useState(true);

  const [error, setError] = useState("");
  const [recentError, setRecentError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setContributions([]);
    setTotalSolved(null);
    setRecentSolved([]);

    setLoading(true);
    setRecentLoading(true);

    setError("");
    setRecentError("");

    if (!username?.trim()) {
      setError("Please provide your LeetCode username.");
      setRecentError("LeetCode username is missing.");
      setLoading(false);
      setRecentLoading(false);

      return () => controller.abort();
    }

    // Fetch heatmap and lifetime statistics
    const fetchActivity = async () => {
      try {
        const encodedUsername = encodeURIComponent(username.trim());

        const [heatmapResponse, statsResponse] = await Promise.all([
          fetch(
            `${API_BASE}/${encodedUsername}/heatmap?view=all`,
            { signal: controller.signal }
          ),

          fetch(
            `${API_BASE}/${encodedUsername}/stats`,
            { signal: controller.signal }
          )
        ]);

        if (!heatmapResponse.ok || !statsResponse.ok) {
          throw new Error("Unable to fetch LeetCode statistics.");
        }

        const [heatmapResult, statsResult] = await Promise.all([
          heatmapResponse.json(),
          statsResponse.json()
        ]);

        if (
          heatmapResult.status !== "success" ||
          statsResult.status !== "success"
        ) {
          throw new Error("Unable to find this LeetCode profile.");
        }

        const dailyData = heatmapResult.data?.dailyContributions;
        const solvedCount = statsResult.data?.totalSolved;

        if (
          !Array.isArray(dailyData) ||
          !Number.isFinite(Number(solvedCount))
        ) {
          throw new Error("Invalid LeetCode response.");
        }

        setContributions(dailyData);
        setTotalSolved(Number(solvedCount));

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("LeetCode activity error:", err);
          setError(err.message || "Unable to load LeetCode activity.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    // Fetch latest accepted submissions
    const fetchRecentSolved = async () => {
      try {
        const query = `
          query RecentAcSubmissions($username: String!) {
            recentAcSubmissionList(username: $username) {
              id
              title
              titleSlug
              timestamp
            }
          }
        `;

        const params = new URLSearchParams({
          query,
          variables: JSON.stringify({
            username: username.trim()
          })
        });

        const response = await fetch(
          `${RECENT_API}?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch recent submissions.");
        }

        const result = await response.json();

        const submissions = result.data?.recentAcSubmissionList;

        if (!Array.isArray(submissions)) {
          throw new Error(
            result.errors?.[0]?.message ||
            "Recent submissions are unavailable."
          );
        }

        setRecentSolved(submissions.slice(0, 5));

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Recent LeetCode submissions error:", err);
          setRecentError(
            "Recent accepted submissions are currently unavailable."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setRecentLoading(false);
        }
      }
    };

    fetchActivity();
    fetchRecentSolved();

    // Clean up requests when the component unmounts
    return () => controller.abort();

  }, [username]);

  // Calculate the last 150 days
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - 149);

  const startKey = formatDate(startDate);
  const todayKey = formatDate(today);

  // Keep only the last 150 days of activity
  const recentActivity = contributions.filter((item) => {
    return item.date >= startKey && item.date <= todayKey;
  });

  // Create a date -> contribution lookup
  const activityMap = new Map(
    contributions.map((item) => [
      item.date,
      Number(item.count) || 0
    ])
  );

  // Total submissions during the displayed 90 days
  const totalSubmissions = recentActivity.reduce(
    (total, item) => total + (Number(item.count) || 0),
    0
  );

  // Maximum daily submissions, used for color intensity
  const maxDailyCount = Math.max(
    1,
    ...recentActivity.map((item) => Number(item.count) || 0)
  );

  // Convert submission count into a color level
  const getLevel = (count) => {
    if (count <= 0) return 0;

    return Math.min(
      4,
      Math.max(1, Math.ceil((count / maxDailyCount) * 4))
    );
  };

  // Build calendar cells, aligned from Sunday
  const calendarDays = [];

  const cursor = new Date(startDate);
  cursor.setDate(cursor.getDate() - cursor.getDay());

  while (cursor <= today) {
    const date = formatDate(cursor);
    const isPadding = cursor < startDate;
    const count = isPadding ? 0 : activityMap.get(date) || 0;

    calendarDays.push({
      date,
      count,
      level: getLevel(count),
      empty: isPadding
    });

    cursor.setDate(cursor.getDate() + 1);
  }

  return (
    

      <div className="leetcode-container">

       

        {/* Main two-column layout */}
        <div className="leetcode-layout">

          {/* LEFT: Heatmap */}
          <div className="leetcode-main-card">

             <div className="leetcode-header">
            <h1>LeetCode Activity</h1>
            <span>{today.getFullYear()}</span>
        </div>

            {loading ? (

              <div className="leetcode-message">
                Loading activity...
              </div>

            ) : error ? (

              <div className="leetcode-message leetcode-error">
                {error}
              </div>

            ) : (

              <>
                {/* Only two statistics */}
                <div className="leetcode-stats">

                  <div className="leetcode-stat">
                    <span>Total Submissions</span>
                    <strong>{totalSubmissions.toLocaleString()}</strong>
                  </div>

                  <div className="leetcode-stat">
                    <span>Total Problems Solved</span>
                    <strong>{totalSolved.toLocaleString()}</strong>
                  </div>

                </div>

                {/* Calendar */}
                <div className="leetcode-calendar-section">

                  <div className="leetcode-calendar-scroll">

                    <div className="leetcode-calendar">

                      <div className="leetcode-weekdays">
                        <span>Sun</span>
                        <span>Mon</span>
                        <span>Tue</span>
                        <span>Wed</span>
                        <span>Thu</span>
                        <span>Fri</span>
                        <span>Sat</span>
                      </div>

                      <div className="leetcode-grid">

                        {calendarDays.map((day) => (

                          <div
                            key={day.date}
                            className={`leetcode-day ${
                              day.empty ? "empty" : ""
                            }`}
                            style={{
                              backgroundColor: day.empty
                                ? "transparent"
                                : COLORS[day.level]
                            }}
                            title={
                              day.empty
                                ? ""
                                : `${day.count} submissions on ${day.date}`
                            }
                            aria-label={
                              day.empty
                                ? undefined
                                : `${day.count} submissions on ${day.date}`
                            }
                          />

                        ))}

                      </div>

                    </div>

                  </div>

            

                </div>
              </>
            )}

          </div>

          {/* RIGHT: Recently solved */}
          <aside className="leetcode-recent-card">

            <div className="leetcode-recent-header">
                <h2>Recently Solved</h2>
            </div>

            {recentLoading ? (

              <div className="leetcode-message">
                Loading recent problems...
              </div>

            ) : recentError ? (

              <div className="leetcode-message leetcode-error">
                {recentError}
              </div>

            ) : recentSolved.length === 0 ? (

              <div className="leetcode-message">
                No recent accepted submissions found.
              </div>

            ) : (

              <div className="leetcode-recent-list">

                {recentSolved.map((problem, index) => (

                  <a
                    key={
                      problem.id ||
                      `${problem.titleSlug}-${problem.timestamp}-${index}`
                    }
                    href={`https://leetcode.com/problems/${encodeURIComponent(problem.titleSlug)}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="leetcode-recent-item"
                  >

                    <div className="leetcode-problem-info">

                      <h3>{problem.title}</h3>

                      <span>
                        Accepted ·{" "}
                        {formatSubmissionDate(problem.timestamp)}
                      </span>

                    </div>

                    <BadgeCheck fill="green" stroke="white" />

                  </a>

                ))}

              </div>

            )}

            <a
              href={`https://leetcode.com/u/${encodeURIComponent(username || "")}/`}
              target="_blank"
              rel="noreferrer"
              className="leetcode-recent-footer"
            >
              Explore profile
             <PersonEllipse fill="black"/>
            </a>

          </aside>

        </div>

      </div>

   
  );
};

export default LeetCodeActivity;
