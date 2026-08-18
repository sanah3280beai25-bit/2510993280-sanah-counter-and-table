// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   const increaseCount = () => {
//     setCount(count + 3);
//   };

//   return (
//     <div>
//       <h1>Count: {count}</h1>

//       <button onClick={increaseCount}>
//         Count
//       </button>
//     </div>
//   );
// }

// export default App;

import StudentTable from "./StudentTable";

function App() {
  return (
    <div>
      <h1>Student Result</h1>

      <StudentTable />
    </div>
  );
}

export default App;

