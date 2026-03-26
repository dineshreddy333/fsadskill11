import React, { useState } from "react";
import Dashboard from "./Dashboard";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function App() {

  const [page, setPage] = useState("home");

  return (

    <div>

      <Dashboard setPage={setPage} />

      {page === "local" && <LocalUserList />}
      {page === "api" && <UserList />}
      {page === "fake" && <FakePostList />}

    </div>

  );

}

export default App;
