import GithubActivity from "../../components/GithubActivity/GithubActivity";
import LeetCodeActivity from "../../components/LeetCodeActivity/LeetCodeActivity";
import { ArrowUpRight } from "lucide-react";
import "./Activity.css";

const Activity = () => {
  return (
    <section className="activity" id="activity">
      <div className="activity-container">
        <div className="activity-header">
          <div className="activity-intro">
            <span>MY DEVELOPMENT JOURNEY</span>

            <h1>Consistency is key.</h1>

            <p>My GitHub and LeetCode progress from the past few months.</p>
          </div>

          <div className="activity-links">
            <a href="https://github.com/TAQNK" target="_blank" rel="noreferrer">
              View GitHub <ArrowUpRight size={16} />
            </a>

            <a
              href="https://leetcode.com/u/tangama/"
              target="_blank"
              rel="noreferrer"
            >
              View LeetCode <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="activity-options">
          <div className="activity-card">
            <GithubActivity />
          </div>

          <div className="activity-card">
            <LeetCodeActivity username="tangama" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Activity;
