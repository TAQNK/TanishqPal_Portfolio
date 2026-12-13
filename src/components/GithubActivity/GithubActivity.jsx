import { GitHubCalendar } from "react-github-calendar";
import "./GithubActivity.css";
const GithubActivity = () => {
  const selectLastFiveMonths = (contributions) => {
    const today = new Date();

    const endDate = new Date(
      Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
    );

    const startDate = new Date(endDate);
    const currentDay = startDate.getUTCDate();

    // Move to the first day before subtracting months
    startDate.setUTCDate(1);
    startDate.setUTCMonth(startDate.getUTCMonth() - 5);

    // Handle months with fewer days (e.g. 31st → 30th)
    const lastDay = new Date(
      Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth() + 1, 0),
    ).getUTCDate();

    startDate.setUTCDate(Math.min(currentDay, lastDay));

    const from = startDate.toISOString().slice(0, 10);
    const to = endDate.toISOString().slice(0, 10);

    return contributions.filter((activity) => {
      return activity.date >= from && activity.date <= to;
    });
  };
  return (
        <div className="github-calendar-box">
          <div className="github-header">
            <h1>GitHub Activity </h1>
            <span>{new Date().getFullYear()}</span>
          </div>
          <GitHubCalendar
            username="TAQNK"
            colorScheme="light"
            transformData={selectLastFiveMonths}
            theme={{
              light: ["#eeeae2", "#f6d98b", "#e9bb59", "#db8d2f", "#a9571c"],
              dark: ["#242424", "#6b4b21", "#946122", "#c17d26", "#e4a63e"],
            }}
            blockSize={12}
            blockMargin={4}
            fontSize={12}
            showTotalCount={true}
            showWeekdayLabels=""
            showColorLegend=""
            blockRadius={4}
            labels={{
              totalCount: "{{count}} contributions in the last 5 months",
            }}
          />
        </div>
     
  );
};

export default GithubActivity;
