// import React, { useState, useEffect } from "react";
// import PollList from "./components/PollList";
// import VotePanel from "./components/VotePanel";
// import Results from "./components/Results";
// import Header from "./components/Header";
// import { polls as initialPolls } from "./data/mockData";
// import "./styles/styles.css";

// function App() {
//   const [polls, setPolls] = useState(initialPolls);
//   const [selectedPoll, setSelectedPoll] = useState(null);
//   const [selectedOption, setSelectedOption] = useState(null);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPolls((prev) =>
//         prev.map((poll) => ({
//           ...poll,
//           options: poll.options.map((opt) => ({
//             ...opt,
//             votes: opt.votes + Math.floor(Math.random() * 2)
//           }))
//         }))
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   const handleVote = (pollId, optionId) => {
//     setSelectedOption(optionId);

//     setPolls((prev) =>
//       prev.map((poll) =>
//         poll.id === pollId
//           ? {
//               ...poll,
//               options: poll.options.map((opt) =>
//                 opt.id === optionId
//                   ? { ...opt, votes: opt.votes + 1 }
//                   : opt
//               )
//             }
//           : poll
//       )
//     );
//   };

//   return (
//     <div className="app">
//       <Header />

//       <div className="grid">
//         <PollList polls={polls} onSelect={setSelectedPoll} />

//         {selectedPoll && (
//           <>
//             <VotePanel
//               poll={selectedPoll}
//               onVote={handleVote}
//               selectedOption={selectedOption}
//             />
//             <Results poll={selectedPoll} />
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;




// ========== new app.jsx ============
import React, { useState, useEffect } from "react";
import PollList from "./components/PollList";
import VotePanel from "./components/VotePanel";
import Results from "./components/Results";
import Header from "./components/Header";
import Login from "./components/Login";
import AddPoll from "./components/AddPoll";
import { polls as initialPolls } from "./data/mockData";
import "./styles/styles.css";


function App() {
  const [polls, setPolls] = useState(initialPolls);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPolls((prev) =>
        prev.map((poll) => ({
          ...poll,
          options: poll.options.map((opt) => ({
            ...opt,
            votes: opt.votes + Math.floor(Math.random() * 2)
          }))
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleVote = (pollId, optionId) => {
    setSelectedOption(optionId);

    setPolls((prev) =>
      prev.map((poll) =>
        poll.id === pollId
          ? {
              ...poll,
              options: poll.options.map((opt) =>
                opt.id === optionId
                  ? { ...opt, votes: opt.votes + 1 }
                  : opt
              )
            }
          : poll
      )
    );
  };

  const handleAddPoll = (newPoll) => {
    setPolls((prev) => [...prev, newPoll]);
  };

  // 🔐 Show login first
  if (!role) {
    return <Login onLogin={setRole} />;
  }

  return (
    <div className="app">
      <Header />

      <div className="grid">
        <PollList polls={polls} onSelect={setSelectedPoll} />

        {/* USER */}
        {role === "user" && selectedPoll && (
          <VotePanel
            poll={selectedPoll}
            onVote={handleVote}
            selectedOption={selectedOption}
          />
        )}

{/* new  */}

{/* new  */}


        {/* ADMIN */}
        {role === "admin" && (
          <>
            <AddPoll onAdd={handleAddPoll} />

            {selectedPoll && (
              <>
                <VotePanel
                  poll={selectedPoll}
                  onVote={handleVote}
                  selectedOption={selectedOption}
                />
                <Results poll={selectedPoll} />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;