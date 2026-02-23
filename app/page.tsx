import dynamic from "next/dynamic";
import CorrespondenceTable from "../components/CorrespondenceTable";

const GraphVisualization = dynamic(() => import("../components/GraphVisualization"))

export default function Home() {
  return (
    <>
      <header className="navbar bg-body-tertiary">
        <nav className="container">
            <div>
              <a className="navbar-brand" href="/#">Sonar MVP</a>
            </div>
        </nav>
      </header>
      <main>
        <div className="container">
          <h1>CSV Datenvorschau + Graph Preview</h1>
          <div className="graph">
            <h2>
              This is where the graph will go
            </h2>
            <GraphVisualization/>
          </div>
          <div className="table">
            <h2>This is where the table will go.</h2>
            <CorrespondenceTable/>
          </div>
        </div>
      </main>
    </>
  );
}
